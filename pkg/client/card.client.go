package client

import (
	"context"

	card "dragonfieldclient/gen/api/card"

	"google.golang.org/grpc"
)

type CardClient struct {
	cc card.CardServiceClient
}

func NewCardClient(conn *grpc.ClientConn) *CardClient {
	return &CardClient{cc: card.NewCardServiceClient(conn)}
}

func (c *CardClient) CreateCard(ctx context.Context, token string, req *card.CreateCardRequest) (*card.Card, error) {
	return c.cc.CreateCard(WithAuth(ctx, token), req)
}

func (c *CardClient) GetCard(ctx context.Context, token string, id int32) (*card.Card, error) {
	return c.cc.GetCard(WithAuth(ctx, token), &card.GetCardRequest{Id: id})
}

func (c *CardClient) GetCards(ctx context.Context, token string, req *card.GetCardsRequest) (*card.GetCardsResponse, error) {
	return c.cc.GetCards(WithAuth(ctx, token), req)
}

func (c *CardClient) UpdateCard(ctx context.Context, token string, req *card.UpdateCardRequest) (*card.Card, error) {
	return c.cc.UpdateCard(WithAuth(ctx, token), req)
}

func (c *CardClient) DeleteCard(ctx context.Context, token string, id int32) error {
	_, err := c.cc.DeleteCard(WithAuth(ctx, token), &card.DeleteCardRequest{Id: id})
	return err
}
