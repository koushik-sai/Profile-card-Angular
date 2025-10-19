import { Component } from '@angular/core';

@Component({
  selector: 'app-profile-card',
  imports: [],
  templateUrl: './profile-card.component.html',
  styleUrl: './profile-card.component.css'
})
export class ProfileCardComponent {
name='Enter your Name';
role='Enter role'; // ex Software Developer
bio = 'Enter bio';//ex: I love building modern, user-friendly web applications using Angular.
profileImage = 'img';
isFollowing = false;

toggleFollow() {
this.isFollowing = !this.isFollowing;
}
}
