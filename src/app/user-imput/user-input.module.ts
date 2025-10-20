import { NgModule } from "@angular/core";
import { UserImputComponent } from "./user-imput.component";
import { FormsModule } from "@angular/forms";

@NgModule({
  declarations: [UserImputComponent],
  imports: [FormsModule],
  exports: [UserImputComponent],
})
export class UserInputModule {}