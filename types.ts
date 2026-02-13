
export interface SlideContent {
  id: number;
  imageUrl: string;
  title: string;
  description: string;
  bgClass: string;
}

export enum ProposalStep {
  STORY = 'STORY',
  SECRET = 'SECRET',
  QUESTION = 'QUESTION',
  SUCCESS = 'SUCCESS'
}
