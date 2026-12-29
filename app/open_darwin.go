package main

import (
	"os"
	"os/exec"
)

func openWindow(url string) {
	home, _ := os.UserHomeDir()
	for _, a := range []string{"Google Chrome", "Microsoft Edge", "Brave Browser"} {
		for _, d := range []string{"/Applications/", home + "/Applications/"} {
			p := d + a + ".app"
			if _, err := os.Stat(p); err == nil {
				if exec.Command("/usr/bin/open", "-na", p, "--args", "--app="+url, "--window-size=1320,860").Run() == nil {
					return
				}
			}
		}
	}
	exec.Command("/usr/bin/open", url).Run()
}
