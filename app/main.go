// BioTabula: sirve la interfaz sólo en este ordenador (127.0.0.1) y la abre en una ventana propia.
package main

import (
	_ "embed"
	"fmt"
	"net"
	"net/http"
	neturl "net/url"
	"os"
	"path/filepath"
	"strings"
	"sync/atomic"
	"time"
)

//go:embed BioTabula.html
var page []byte

// escucha abre siempre que puede el mismo puerto: el navegador guarda los ajustes y los modelos
// por dirección, y con un puerto distinto en cada sesión se perderían.
func escucha() (net.Listener, error) {
	for p := 47613; p < 47618; p++ {
		if ln, err := net.Listen("tcp", fmt.Sprintf("127.0.0.1:%d", p)); err == nil {
			return ln, nil
		}
	}
	return net.Listen("tcp", "127.0.0.1:0")
}

// abrible dice si un archivo es de los que lee BioTabula.
func abrible(f string) bool {
	switch strings.ToLower(filepath.Ext(f)) {
	case ".btab", ".sav", ".zsav", ".xlsx", ".csv", ".xpt":
		return true
	}
	return false
}

func main() {
	ln, err := escucha()
	if err != nil {
		os.Exit(1)
	}
	host := ln.Addr().String()
	url := "http://" + host + "/"
	var conns, seen, last atomic.Int64
	last.Store(time.Now().UnixMilli())
	mux := http.NewServeMux()
	mux.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
		if r.URL.Path != "/" {
			http.NotFound(w, r)
			return
		}
		w.Header().Set("Content-Type", "text/html; charset=utf-8")
		w.Header().Set("Cache-Control", "no-store")
		w.Header().Set("Content-Security-Policy", "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; font-src data:; connect-src 'self'")
		w.Write(page)
	})
	mux.HandleFunc("/bajar", bajar)
	// Archivo que se ha abierto con doble clic: se entrega una sola vez a la ventana.
	var entregado atomic.Bool
	mux.HandleFunc("/abrir", func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Cache-Control", "no-store")
		w.Header().Set("X-Content-Type-Options", "nosniff")
		if len(os.Args) < 2 || r.Header.Get("Sec-Fetch-Site") == "cross-site" || !abrible(os.Args[1]) || entregado.Swap(true) {
			w.WriteHeader(http.StatusNoContent)
			return
		}
		b, err := os.ReadFile(os.Args[1])
		if err != nil {
			w.WriteHeader(http.StatusNoContent)
			return
		}
		w.Header().Set("Content-Type", "application/octet-stream")
		w.Header().Set("X-Nombre", neturl.PathEscape(filepath.Base(os.Args[1])))
		w.Write(b)
	})
	mux.HandleFunc("/vivo", func(w http.ResponseWriter, r *http.Request) {
		f, ok := w.(http.Flusher)
		if !ok {
			return
		}
		w.Header().Set("Content-Type", "text/event-stream")
		w.Header().Set("Cache-Control", "no-store")
		conns.Add(1)
		seen.Store(1)
		defer func() { last.Store(time.Now().UnixMilli()); conns.Add(-1) }()
		fmt.Fprint(w, "retry: 1000\n\n")
		f.Flush()
		t := time.NewTicker(20 * time.Second)
		defer t.Stop()
		for {
			select {
			case <-r.Context().Done():
				return
			case <-t.C:
				if _, err := fmt.Fprint(w, ": ok\n\n"); err != nil {
					return
				}
				f.Flush()
			}
		}
	})
	// Sólo se aceptan peticiones dirigidas a esta dirección local.
	h := http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if !strings.EqualFold(r.Host, host) {
			http.Error(w, "", http.StatusForbidden)
			return
		}
		mux.ServeHTTP(w, r)
	})
	go http.Serve(ln, h)
	if os.Getenv("BIOTABULA_PRUEBA") != "" {
		fmt.Println(url)
	} else {
		openWindow(url)
	}
	// El programa termina solo unos segundos después de cerrar la ventana.
	for {
		time.Sleep(500 * time.Millisecond)
		idle := time.Now().UnixMilli() - last.Load()
		if conns.Load() == 0 && ((seen.Load() == 1 && idle > 6000) || (seen.Load() == 0 && idle > 180000)) {
			return
		}
	}
}
