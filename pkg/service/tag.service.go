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
	tokens *TokenService
}

func NewTagService(conn *grpc.ClientConn, tokens *TokenService) *TagService {
	return &TagService{client: client.NewTagClient(conn), tokens: tokens}
}

func (s *TagService) accessToken() (string, error) {
	token, err := s.tokens.LoadAccess()
	if err != nil {
		return "", toErrDTO(err)
	}
	return token, nil
}

func (s *TagService) CreateTag(name string) (model.Tag, error) {
	token, err := s.accessToken()
	if err != nil {
		return model.Tag{}, err
	}

	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()

	res, err := s.client.CreateTag(ctx, token, name)
	if err != nil {
		return model.Tag{}, toErrDTO(err)
	}
	return tagToModel(res), nil
}

type TagListResult struct {
	Tags []model.Tag `json:"tags"`
}

func (s *TagService) GetTags(search *string) (TagListResult, error) {
	token, err := s.accessToken()
	if err != nil {
		return TagListResult{Tags: make([]model.Tag, 0)}, err
	}

	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()

	req := &tag.GetTagsRequest{}
	if search != nil {
		req.Search = search // ← если в GetTagsRequest есть поле Search; иначе уберите эту строку
	}

	res, err := s.client.GetTags(ctx, token, req)
	if err != nil {
		return TagListResult{
			Tags: make([]model.Tag, 0),
		}, toErrDTO(err)
	}
	out := TagListResult{
		Tags: make([]model.Tag, 0, len(res.GetTags())),
	}
	for _, t := range res.GetTags() {
		out.Tags = append(out.Tags, tagToModel(t))
	}
	return out, nil
}

func (s *TagService) DeleteTag(id int32) error {
	token, err := s.accessToken()
	if err != nil {
		return err
	}

	ctx, cancel := context.WithTimeout(context.Background(), rpcTimeout)
	defer cancel()
	return toErrDTO(s.client.DeleteTag(ctx, token, id))
}
