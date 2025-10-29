import { Component, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-video-player',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './video-player.component.html',
  styleUrls: ['./video-player.component.css']
})
export class VideoPlayerComponent {
  @ViewChild('videoPlayer', { static: false }) videoPlayer!: ElementRef<HTMLVideoElement>;

  videoSrc: string = 'https://archive.org/download/BigBuckBunny_328/BigBuckBunny_512kb.mp4';

  isPlaying = false;
  currentTime = 0;
  duration = 0;
  playbackRate = 1;
  thumbnails: { time: number, src: string }[] = [];

  ngOnInit(): void {
    for (let i = 0; i < 10; i++) {
      this.thumbnails.push({
        time: i * 10,
        src: `https://placehold.co/80x45?text=${i * 10}s`
      });
    }
  }

  togglePlay(): void {
    const video = this.videoPlayer.nativeElement;
    if (video.paused) {
      video.play();
      this.isPlaying = true;
    } else {
      video.pause();
      this.isPlaying = false;
    }
  }

  onTimeUpdate(): void {
    const video = this.videoPlayer.nativeElement;
    this.currentTime = video.currentTime;
    this.duration = video.duration;
  }

  onSeek(event: any): void {
    const video = this.videoPlayer.nativeElement;
    video.currentTime = event.target.value;
  }

  changeSpeed(event: any): void {
    const video = this.videoPlayer.nativeElement;
    this.playbackRate = event.target.value;
    video.playbackRate = this.playbackRate;
  }

  skip(seconds: number): void {
    const video = this.videoPlayer.nativeElement;
    video.currentTime = Math.min(Math.max(0, video.currentTime + seconds), video.duration);
  }

  jumpToFrame(time: number): void {
    const video = this.videoPlayer.nativeElement;
    video.pause();
    video.currentTime = time;
    this.isPlaying = false;
  }
}
