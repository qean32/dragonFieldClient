package main

import (
	"context"
	"dragonfieldclient/pkg/client"
	"dragonfieldclient/pkg/service"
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
	auth := client.NewAuthState()
	conn, err := client.Dial("localhost:50051")
	if err != nil {
		log.Fatalf("grpc dial: %v", err)
	}
	defer conn.Close()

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

type tokenAuth struct {
	token string
}

func (t *tokenAuth) GetRequestMetadata(ctx context.Context, uri ...string) (map[string]string, error) {
	return map[string]string{
		"authorization": "Bearer " + t.token,
	}, nil
}

// Если соединение insecure (локально) — false. Для TLS — true.
func (t *tokenAuth) RequireTransportSecurity() bool {
	return true // или false для локальной разработки
}
