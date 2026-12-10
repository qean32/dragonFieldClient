import { Button, File } from "@/component/ui";
import { useUser } from "@/lib/hook";
import { cardService } from "@/service";
import { handleRequest, toast_ } from "@/lib/func";
import type { Comment } from "@/model";

interface Props {
    comment: Comment;
    onDelete?: (id: number) => void;
}

export const CommentItem = ({ comment, onDelete }: Props) => {
    const { user } = useUser();
    const isAuthor = comment.authorId === user?.id;

    const handleDelete = () => {
        handleRequest<void, void>({
            data: undefined as unknown as void,
            fetch: () => cardService.deleteComment(comment.id),
            callback: () => {
                toast_("Комментарий удалён");
                onDelete?.(comment.id);
            },
        });
    };

    const authorName = comment.author?.name || "Аноним";
    const files = (comment.files ?? []).filter(Boolean);

    return (
        <div className="flex flex-col gap-3 pt-4 border-t border-white/10 first:border-0">
            <div className="flex items-start gap-3 text-xs text-smoke-muted">
                <span className="font-semibold text-smoke">{authorName}</span>
                <span className="ml-1">{new Date(comment.createdAt).toLocaleString("ru-RU")}</span>
            </div>

            <div className="whitespace-pre-wrap text-smoke text-sm leading-relaxed">
                {comment.message}
            </div>

            {files.length > 0 && (
                <div className="flex flex-col gap-2">
                    {files.map(item => {
                        return <File url={item} />
                    })}
                </div>
            )}

            {isAuthor && (
                <Button
                    type="button"
                    variant="danger"
                    size="sm"
                    onClick={handleDelete}
                    className="self-start"
                >
                    Удалить
                </Button>
            )}
        </div>
    );
};
