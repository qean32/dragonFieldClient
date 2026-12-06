package client

import (
	"context"
	"dragonfieldclient/gen/api/user"

	"google.golang.org/grpc"
)

type UserClient struct {
	cc user.UserServiceClient
}

func NewUserClient(conn *grpc.ClientConn) *UserClient {
	return &UserClient{cc: user.NewUserServiceClient(conn)}
}

func (c *UserClient) UpdateUser(ctx context.Context, token string, req *user.UpdateUserRequest) (*user.User, error) {
	return c.cc.UpdateUser(WithAuth(ctx, token), req)
}

func (c *UserClient) GetUser(ctx context.Context, token string, id int32) (*user.PublicUser, error) {
	return c.cc.GetUser(WithAuth(ctx, token), &user.GetUserRequest{Id: id})
}

func (c *UserClient) GetUsers(ctx context.Context, token string, req *user.GetUsersRequest) (*user.GetUsersResponse, error) {
	return c.cc.GetUsers(WithAuth(ctx, token), req)
}
