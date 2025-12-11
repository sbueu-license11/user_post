export class CreatePostDto {
    id: number;
    title: string;
    description: string;
    user_id: number;
    reaction_count: number;
    comment_count: number;
    created_at: Date;
    updated_at: Date;
}
