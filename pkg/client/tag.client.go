package client

import (
	"context"
	"dragonfieldclient/gen/api/tag"

	"google.golang.org/grpc"
)

type TagClient struct {
	cc tag.TagServiceClient
}

func NewTagClient(conn *grpc.ClientConn) *TagClient {
	return &TagClient{cc: tag.NewTagServiceClient(conn)}
}

func (c *TagClient) CreateTag(ctx context.Context, token, name string) (*tag.Tag, error) {
	return c.cc.CreateTag(WithAuth(ctx, token), &tag.CreateTagRequest{Name: name})
}

func (c *TagClient) GetTags(ctx context.Context, token string, req *tag.GetTagsRequest) (*tag.GetTagsResponse, error) {
	return c.cc.GetTags(WithAuth(ctx, token), req)
}

func (c *TagClient) DeleteTag(ctx context.Context, token string, id int32) error {
	_, err := c.cc.DeleteTag(WithAuth(ctx, token), &tag.DeleteTagRequest{Id: id})
	return err
}
