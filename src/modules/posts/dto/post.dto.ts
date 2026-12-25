import { IsNotEmpty, IsString, MinLength } from "class-validator";

export class PostDto {
    @IsNotEmpty()
    @MinLength(4)
    readonly title: string;

    @IsString()
    @IsNotEmpty()
    readonly body: string;
}