package main

import (
	"os"
	"os/exec"
	"path/filepath"
	"syscall"
	"unsafe"
)

func openWindow(url string) {
	for _, rel := range []string{`Microsoft\Edge\Application\msedge.exe`, `Google\Chrome\Application\chrome.exe`, `BraveSoftware\Brave-Browser\Application\brave.exe`} {
		for _, v := range []string{"ProgramFiles(x86)", "ProgramFiles", "ProgramW6432", "LocalAppData"} {
			d := os.Getenv(v)
			if d == "" {
				continue
			}
			p := filepath.Join(d, rel)
			if _, err := os.Stat(p); err == nil {
				if exec.Command(p, "--app="+url, "--window-size=1320,860").Start() == nil {
					return
				}
			}
		}
	}
	// navegador predeterminado
	abrir, _ := syscall.UTF16PtrFromString("open")
	dir, _ := syscall.UTF16PtrFromString(url)
	syscall.NewLazyDLL("shell32.dll").NewProc("ShellExecuteW").Call(0, uintptr(unsafe.Pointer(abrir)), uintptr(unsafe.Pointer(dir)), 0, 0, 1)
}
