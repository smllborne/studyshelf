import { IsBoolean } from "class-validator";

export class UpdateSavedDto{
    @IsBoolean()
    isRead: boolean;
}