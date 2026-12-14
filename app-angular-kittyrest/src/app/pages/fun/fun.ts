import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface QuizQuestion {
  question: string;
  answers: string[];
}

@Component({
  selector: 'app-fun',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './fun.html',
  styleUrl: './fun.css'
})
export class Fun {

  // -------------------------
  // PERSONALITY QUIZ
  // -------------------------

  questions: QuizQuestion[] = [
    {
      question: 'How would you spend your ideal afternoon?',
      answers: [
        'Exploring somewhere new',
        'Taking a long nap',
        'Playing with my favourite toys',
        'Relaxing with my favourite people'
      ]
    },
    {
      question: 'What best describes your personality?',
      answers: [
        'Adventurous and curious',
        'Calm and affectionate',
        'Energetic and playful',
        'Independent and elegant'
      ]
    },
    {
      question: 'Choose your favourite place:',
      answers: [
        'A garden full of things to discover',
        'A cosy sofa',
        'A playground full of activities',
        'A quiet and comfortable room'
      ]
    },
    {
      question: 'What do you value the most?',
      answers: [
        'Freedom',
        'Comfort',
        'Fun',
        'Peace and quiet'
      ]
    }
  ];

  currentQuestion = 0;
  selectedAnswers: number[] = [];
  quizFinished = false;

  quizResults = [
    {
      breed: 'Abyssinian',
      description: 'You are curious, adventurous and always ready to explore. You love discovering new things!',
      image: '/breeds/abyssinian.jpg'
    },
    {
      breed: 'Ragdoll',
      description: 'You are gentle, affectionate and enjoy the little things in life. You make everyone feel at home.',
      image: '/breeds/ragdoll.jpg'
    },
    {
      breed: 'Bengal',
      description: 'You are energetic, playful and full of personality. There is never a boring moment around you!',
      image: '/breeds/bengal.jpg'
    },
    {
      breed: 'Russian Blue',
      description: 'You are independent, thoughtful and elegant. You appreciate peaceful moments and your own space.',
      image: '/breeds/russian_blue.jpg'
    }
  ];

  selectAnswer(answerIndex: number): void {
    this.selectedAnswers[this.currentQuestion] = answerIndex;
  }

  nextQuestion(): void {
    if (this.currentQuestion < this.questions.length - 1) {
      this.currentQuestion++;
    } else {
      this.quizFinished = true;
    }
  }

  previousQuestion(): void {
    if (this.currentQuestion > 0) {
      this.currentQuestion--;
    }
  }

  get quizResult() {
    if (this.selectedAnswers.length === 0) {
      return this.quizResults[0];
    }

    // Each answer corresponds to one personality type.
    const scores = [0, 0, 0, 0];

    this.selectedAnswers.forEach(answer => {
      scores[answer]++;
    });

    const winningIndex = scores.indexOf(Math.max(...scores));

    return this.quizResults[winningIndex];
  }

  restartQuiz(): void {
    this.currentQuestion = 0;
    this.selectedAnswers = [];
    this.quizFinished = false;
  }

  // -------------------------
  // SHARE YOUR CAT
  // -------------------------

  selectedFileUrl: string | null = null;
  selectedFileType: 'image' | 'video' | null = null;
  selectedFileName = '';
  uploadMessage = '';

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    if (!file) {
      return;
    }

    if (!file.type.startsWith('image/') &&
        !file.type.startsWith('video/')) {
      this.uploadMessage = 'Please select an image or video file.';
      return;
    }

    if (this.selectedFileUrl) {
      URL.revokeObjectURL(this.selectedFileUrl);
    }

    this.selectedFileUrl = URL.createObjectURL(file);
    this.selectedFileType = file.type.startsWith('video/')
      ? 'video'
      : 'image';

    this.selectedFileName = file.name;
    this.uploadMessage = 'Your file is ready to preview!';
  }

  clearSelectedFile(): void {
    if (this.selectedFileUrl) {
      URL.revokeObjectURL(this.selectedFileUrl);
    }

    this.selectedFileUrl = null;
    this.selectedFileType = null;
    this.selectedFileName = '';
    this.uploadMessage = '';
  }

  submitPost(event: Event): void {
    event.preventDefault();

    if (!this.selectedFileUrl) {
      this.uploadMessage = 'Please select a photo or video first.';
      return;
    }

    this.uploadMessage =
      'Your post is ready! Firebase will allow you to share it with the community later.';
  }
}