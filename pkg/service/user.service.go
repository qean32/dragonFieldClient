package service

import (
	"context"
	"fmt"

	"google.golang.org/grpc"

	user "dragonfieldclient/gen/api/user"
	"dragonfieldclient/pkg/client"
	"dragonfieldclient/pkg/model"
)

type UserService struct {
	client *client.UserClient
	auth   *client.AuthState
}

type UserListResult struct {
	Users []model.User `json:"users"`
	Total int32        `json:"total"`
}

func NewUserService(conn *grpc.ClientConn, auth *client.AuthState) *UserService {
	return &UserService{client: client.NewUserClient(conn), auth: auth}
}

func (s *UserService) UpdateUser(name, email, bio *string) (model.User, error) {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()
	res, err := s.client.UpdateUser(ctx, s.auth.Access(), &user.UpdateUserRequest{
		Name: name, Email: email, Bio: bio,
	})
	if err != nil {
		return model.User{}, toErrDTO(err)
	}
	return userToModel(res), nil
}

func (s *UserService) GetUser(id int32) (model.User, error) {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()
	fmt.Println(s.auth.Access() + "zxc")
	res, err := s.client.GetUser(ctx, s.auth.Access(), id)
	if err != nil {
		return model.User{}, toErrDTO(err)
	}
	return publicUserToModel(res), nil
}

func (s *UserService) GetUsers(skip, take int32) (UserListResult, error) {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()
	res, err := s.client.GetUsers(ctx, s.auth.Access(), &user.GetUsersRequest{Skip: skip, Take: take})
	if err != nil {
		return UserListResult{
			Users: make([]model.User, 0),
			Total: 0,
		}, toErrDTO(err)
	}
	out := make([]model.User, 0, len(res.GetUsers()))
	for _, u := range res.GetUsers() {
		out = append(out, publicUserToModel(u))
	}
	return UserListResult{Users: out, Total: res.GetTotal()}, nil
}
