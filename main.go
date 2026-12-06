package main

import (
	"dragonfieldclient/client"
	"dragonfieldclient/service"
	"embed"
	"log"
	"time"

	"github.com/wailsapp/wails/v3/pkg/application"
)

var assets embed.FS

func init() {
	application.RegisterEvent[string]("time")
}

func main() {
	conn, err := client.Dial("localhost:50051")
	if err != nil {
		log.Fatalf("grpc dial: %v", err)
	}
	defer conn.Close()

	auth := client.NewAuthState()

	app := application.New(application.Options{
		Name:        "dragonfield",
		Description: "dragonfield client",
		Services: []application.Service{
			application.NewService(service.NewCardService(conn, auth)),
			application.NewService(service.NewCategoryService(conn, auth)),
			application.NewService(service.NewTagService(conn, auth)),
			application.NewService(service.NewUserService(conn, auth)),
			application.NewService(service.NewAuthService(conn, auth)),
			application.NewService(service.NewTokenService()),
		},
		Assets: application.AssetOptions{
			Handler: application.AssetFileServerFS(assets),
		},
		Mac: application.MacOptions{
			ApplicationShouldTerminateAfterLastWindowClosed: true,
		},
	})

	app.Window.NewWithOptions(application.WebviewWindowOptions{
		Title:     "",
		Width:     1000,
		Height:    618,
		MinHeight: 618,
		MinWidth:  1000,
		Mac: application.MacWindow{
			InvisibleTitleBarHeight: 50,
			Backdrop:                application.MacBackdropTranslucent,
			TitleBar:                application.MacTitleBarHiddenInset,
		},
		BackgroundColour: application.NewRGB(6, 7, 15),
		URL:              "/",
	})

	go func() {
		for {
			app.Event.Emit("time", time.Now().Format(time.RFC1123))
			time.Sleep(time.Second)
		}
	}()

	if err := app.Run(); err != nil {
		log.Fatal(err)
	}
}
