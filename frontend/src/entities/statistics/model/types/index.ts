type Statistic = {
  word_count: number;
  sentence_count: number;
  character_count: number;
  character_count_no_spaces: number;
  paragraph_count: number;
  average_word_length: number;
  average_sentence_length: number;
  word_length_distribution: Record<string, number>;
  top_words: Record<string, number>;
  sentence_length_distribution: {
    short: number;
    medium: number;
    long: number;
  };
  readability: {
    flesch_reading_ease: number;
    automated_readability_index: number;
  };
};

type Changes = {
  word_count_change: number;
  word_count_change_percent: number;
  sentence_count_change: number;
  character_count_change: number;
};

export type Statistics = {
  original: Statistic;
  processed: Statistic;
  changes: Changes;
};
