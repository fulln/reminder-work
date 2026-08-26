export interface ReminderEmail {
  readonly to: string;
  readonly title: string;
  readonly dueAt: string;
  readonly manageUrl: string;
  readonly unsubscribeUrl: string;
}

export interface VerificationEmail {
  readonly to: string;
  readonly verificationUrl: string;
  readonly expiresAt: string;
}

export interface ReminderEmailPort {
  sendReminder(message: ReminderEmail): Promise<void>;
}

export interface VerificationEmailPort {
  sendVerification(message: VerificationEmail): Promise<void>;
}

export interface FeedbackEmail {
  readonly to: string;
  readonly senderEmail?: string | null;
  readonly category: string;
  readonly message: string;
  readonly submittedAt: string;
  readonly userAgent?: string | null;
}

export interface FeedbackEmailPort {
  sendFeedback(message: FeedbackEmail): Promise<void>;
}
