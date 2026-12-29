package main

import "os/exec"

// Abre una ventana propia con un navegador de la familia de Chrome; si no hay, usa el predeterminado.
func openWindow(url string) {
	for _, n := range []string{"google-chrome", "google-chrome-stable", "microsoft-edge", "microsoft-edge-stable", "chromium", "chromium-browser", "brave-browser", "vivaldi"} {
		if p, err := exec.LookPath(n); err == nil {
			if exec.Command(p, "--app="+url, "--window-size=1320,860", "--class=BioTabula").Start() == nil {
				return
			}
		}
	}
	exec.Command("xdg-open", url).Start()
}
