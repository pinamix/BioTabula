package main

import (
	"errors"
	"io"
	"mime"
	"net"
	"net/http"
	"net/url"
	"os"
	"path"
	"strings"
	"syscall"
	"time"
)

const maxBajar = 200 << 20 // 200 MB

var errPrivada = errors.New("dirección privada")

// publica indica si una dirección IP es de internet y no de este ordenador o de su red.
func publica(ip net.IP) bool {
	if v4 := ip.To4(); v4 != nil && (v4[0] == 0 || v4[0] >= 240 || (v4[0] == 100 && v4[1]&0xc0 == 64)) {
		return false
	}
	return ip.IsGlobalUnicast() && !ip.IsPrivate()
}

func clienteBajar() *http.Client {
	d := &net.Dialer{Timeout: 20 * time.Second}
	// Con un servidor intermediario configurado es él quien resuelve el nombre, y puede estar en la red local.
	if os.Getenv("HTTPS_PROXY") == "" && os.Getenv("https_proxy") == "" && os.Getenv("HTTP_PROXY") == "" && os.Getenv("http_proxy") == "" {
		d.Control = func(_, addr string, _ syscall.RawConn) error {
			h, _, err := net.SplitHostPort(addr)
			if err != nil {
				return err
			}
			if ip := net.ParseIP(h); ip == nil || !publica(ip) {
				return errPrivada
			}
			return nil
		}
	}
	return &http.Client{Timeout: 5 * time.Minute, Transport: &http.Transport{Proxy: http.ProxyFromEnvironment, DialContext: d.DialContext, TLSHandshakeTimeout: 20 * time.Second, ResponseHeaderTimeout: 60 * time.Second, ForceAttemptHTTP2: true}}
}

// bajar descarga el archivo cuya dirección escribe el usuario. Sólo atiende a la propia página:
// la cabecera X-BioTabula obliga al navegador a pedir permiso si la petición viene de otro sitio, y aquí no se da.
func bajar(w http.ResponseWriter, r *http.Request) {
	falla := func(c int, t string) {
		w.Header().Set("X-Error", url.PathEscape(t))
		w.WriteHeader(c)
	}
	if r.Method != http.MethodPost || r.Header.Get("X-BioTabula") != "1" || (r.Header.Get("Origin") != "" && r.Header.Get("Origin") != "http://"+r.Host) {
		falla(http.StatusForbidden, "Petición no permitida.")
		return
	}
	b, _ := io.ReadAll(io.LimitReader(r.Body, 8192))
	u, err := url.Parse(strings.TrimSpace(string(b)))
	if err != nil || (u.Scheme != "https" && u.Scheme != "http") || u.Hostname() == "" {
		falla(http.StatusBadRequest, "La dirección no es válida.")
		return
	}
	q, err := http.NewRequestWithContext(r.Context(), http.MethodGet, u.String(), nil)
	if err != nil {
		falla(http.StatusBadRequest, "La dirección no es válida.")
		return
	}
	q.Header.Set("User-Agent", "Mozilla/5.0 (compatible; BioTabula)")
	q.Header.Set("Accept", "*/*")
	c := clienteBajar()
	defer c.CloseIdleConnections()
	p, err := c.Do(q)
	if err != nil {
		var dns *net.DNSError
		var ne net.Error
		switch {
		case errors.Is(err, errPrivada):
			falla(http.StatusBadRequest, "Esa dirección es de este ordenador o de su red local, no de internet.")
		case errors.As(err, &dns):
			falla(http.StatusBadGateway, "No se encuentra el sitio "+u.Hostname()+". Revise la dirección y la conexión a internet.")
		case errors.As(err, &ne) && ne.Timeout():
			falla(http.StatusGatewayTimeout, "El sitio tarda demasiado en responder. Inténtelo más tarde.")
		default:
			falla(http.StatusBadGateway, "No se ha podido conectar con "+u.Hostname()+". Revise la conexión a internet.")
		}
		return
	}
	defer p.Body.Close()
	if p.StatusCode != http.StatusOK {
		t := "El sitio ha respondido con el error " + p.Status + "."
		if p.StatusCode == 404 || p.StatusCode == 410 {
			t = "El archivo no está en esa dirección (error 404)."
		} else if p.StatusCode == 401 || p.StatusCode == 403 {
			t = "El sitio no permite descargar el archivo sin permiso. Descárguelo con el navegador y ábralo desde el disco."
		}
		falla(http.StatusBadGateway, t)
		return
	}
	datos, err := io.ReadAll(io.LimitReader(p.Body, maxBajar+1))
	if err != nil {
		falla(http.StatusBadGateway, "La descarga se ha interrumpido. Inténtelo otra vez.")
		return
	}
	if len(datos) > maxBajar {
		falla(http.StatusBadGateway, "El archivo ocupa más de 200 MB. Descárguelo con el navegador y ábralo desde el disco.")
		return
	}
	nombre := path.Base(p.Request.URL.Path)
	if _, m, err := mime.ParseMediaType(p.Header.Get("Content-Disposition")); err == nil && m["filename"] != "" {
		nombre = path.Base(strings.ReplaceAll(m["filename"], "\\", "/"))
	}
	if nombre == "/" || nombre == "." {
		nombre = ""
	}
	w.Header().Set("X-Nombre", url.PathEscape(nombre))
	w.Header().Set("Content-Type", "application/octet-stream")
	w.Header().Set("X-Content-Type-Options", "nosniff")
	w.Header().Set("Cache-Control", "no-store")
	w.Write(datos)
}
