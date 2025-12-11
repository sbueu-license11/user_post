export class CreateCommentDto {
    id: number;
    post_id: number;
    user_id: number;
    comment_text: string;
    created_at: Date;
    updated_at: Date;

}
