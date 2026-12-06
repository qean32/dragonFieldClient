package service

import (
	"context"

	"google.golang.org/grpc"

	tag "dragonfieldclient/gen/api/tag"
	"dragonfieldclient/pkg/client"
	"dragonfieldclient/pkg/model"
)

type TagService struct {
	client *client.TagClient
	auth   *client.AuthState
}

func NewTagService(conn *grpc.ClientConn, auth *client.AuthState) *TagService {
	return &TagService{client: client.NewTagClient(conn), auth: auth}
}

func (s *TagService) CreateTag(name string) (model.Tag, error) {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()
	res, err := s.client.CreateTag(ctx, s.auth.Access(), name)
	if err != nil {
		return model.Tag{}, toErrDTO(err)
	}
	return tagToModel(res), nil
}

type TagListResult struct {
	Tags []model.Tag `json:"tags"`
}

func (s *TagService) GetTags(search *string) (TagListResult, error) {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()
	res, err := s.client.GetTags(ctx, s.auth.Access(), &tag.GetTagsRequest{})
	if err != nil {
		return TagListResult{
			Tags: make([]model.Tag, 0),
		}, toErrDTO(err)
	}
	out := TagListResult{
		Tags: make([]model.Tag, 0),
	}
	for _, t := range res.GetTags() {
		out.Tags = append(out.Tags, tagToModel(t))
	}
	return out, nil
}

func (s *TagService) DeleteTag(id int32) error {
	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()
	return toErrDTO(s.client.DeleteTag(ctx, s.auth.Access(), id))
}
