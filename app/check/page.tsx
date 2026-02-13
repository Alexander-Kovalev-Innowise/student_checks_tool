'use client';

import { useTranslation } from '@/hooks/useTranslation';
import { Topic, TopicResult, QuestionWithContext } from '@/types/topic';
import { GUIDING_QUESTIONS } from '@/data/guiding-questions';
import {
  Box,
  Button,
  Card,
  Group,
  List,
  Progress,
  Stack,
  Text,
  ThemeIcon,
  Title,
} from '@mantine/core';
import { IconQuestionMark } from '@tabler/icons-react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import styles from './page.module.css';

export default function CheckPage(): JSX.Element {
  const router = useRouter();

  const { t } = useTranslation();

  const [sessionData, setSessionData] = useState<{
    selectedTopics: Topic[];
    numberOfQuestions: number;
  } | null>(null);

  const [selectedQuestions, setSelectedQuestions] = useState<QuestionWithContext[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [results, setResults] = useState<TopicResult[]>([]);
  const [currentTopicStartTime, setCurrentTopicStartTime] = useState<number>(0);
  const [elapsedTime, setElapsedTime] = useState<number>(0);
  const [sessionStartTime] = useState<number>(Date.now());

  useEffect(() => {
    const stored = sessionStorage.getItem('checkSession');
    if (!stored) {
      router.push('/');
      return;
    }

    const data = JSON.parse(stored);
    setSessionData(data);

    // Collect all questions from all selected topics
    const allQuestions: QuestionWithContext[] = [];
    data.selectedTopics.forEach((topic: Topic) => {
      topic.content.forEach((content) => {
        content.questions.forEach((question) => {
          allQuestions.push({
            topicId: topic.id,
            topicTitle: topic.topic,
            subtopicId: content.id,
            subtopicTitle: content.subtopic,
            questionId: question.id,
            questionTitle: question.title,
          });
        });
      });
    });

    // Shuffle and select N questions
    for (let i = allQuestions.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [allQuestions[i], allQuestions[j]] = [allQuestions[j], allQuestions[i]];
    }

    const selected = allQuestions.slice(0, data.numberOfQuestions);
    setSelectedQuestions(selected);
    setCurrentTopicStartTime(Date.now());
  }, [router]);

  useEffect(() => {
    if (currentTopicStartTime === 0) return;

    const interval = setInterval(() => {
      setElapsedTime(Math.floor((Date.now() - currentTopicStartTime) / 1000));
    }, 1000);

    return () => clearInterval(interval);
  }, [currentTopicStartTime]);


  const saveCurrentQuestionTime = (): void => {
    if (selectedQuestions.length === 0) return;

    const currentQuestion = selectedQuestions[currentQuestionIndex];
    const timeSpent = Math.floor((Date.now() - currentTopicStartTime) / 1000);

    const result: TopicResult = {
      topicId: currentQuestion.topicId,
      topicTitle: currentQuestion.topicTitle,
      subtopicId: currentQuestion.subtopicId,
      subtopicTitle: currentQuestion.subtopicTitle,
      questionId: currentQuestion.questionId,
      questionTitle: currentQuestion.questionTitle,
      timeSpent,
    };

    setResults((prev) => {
      const updated = [...prev];
      updated[currentQuestionIndex] = result;
      return updated;
    });
  };

  const handlePreviousQuestion = (): void => {
    if (currentQuestionIndex === 0) return;

    saveCurrentQuestionTime();
    const newIndex = currentQuestionIndex - 1;
    setCurrentQuestionIndex(newIndex);
    
    // Restore saved time if exists, otherwise start from 0
    const savedResult = results[newIndex];
    if (savedResult) {
      const savedTime = savedResult.timeSpent * 1000;
      setCurrentTopicStartTime(Date.now() - savedTime);
      setElapsedTime(savedResult.timeSpent);
    } else {
      setCurrentTopicStartTime(Date.now());
      setElapsedTime(0);
    }
  };

  const handleNextQuestion = (): void => {
    if (selectedQuestions.length === 0) return;

    saveCurrentQuestionTime();

    if (currentQuestionIndex < selectedQuestions.length - 1) {
      const newIndex = currentQuestionIndex + 1;
      setCurrentQuestionIndex(newIndex);
      
      // Restore saved time if exists, otherwise start from 0
      const savedResult = results[newIndex];
      if (savedResult) {
        const savedTime = savedResult.timeSpent * 1000;
        setCurrentTopicStartTime(Date.now() - savedTime);
        setElapsedTime(savedResult.timeSpent);
      } else {
        setCurrentTopicStartTime(Date.now());
        setElapsedTime(0);
      }
    } else {
      finishCheck();
    }
  };

  const finishCheck = (): void => {
    saveCurrentQuestionTime();

    // Sort results by question index to maintain order
    const resultsArray = Array.from(results.entries())
      .sort(([a], [b]) => a - b)
      .map(([, result]) => result);
    
    const finalSessionData = {
      ...sessionData,
      results: resultsArray,
      startTime: sessionStartTime,
    };
    sessionStorage.setItem('checkSession', JSON.stringify(finalSessionData));
    router.push('/results');
  };

  if (!sessionData || selectedQuestions.length === 0) {
    return (
      <Box className={styles.container}>
        <Text c="dimmed">{t('common.loading')}</Text>
      </Box>
    );
  }

  const currentQuestion = selectedQuestions[currentQuestionIndex];
  const completedCount = currentQuestionIndex;
  const totalCount = selectedQuestions.length;

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = ((completedCount + 1) / totalCount) * 100;

  return (
    <Box className={styles.container}>
      <Box className={styles.content}>
        <Card className={styles.progressCard} shadow="sm" padding="lg" radius="md" withBorder>
          <Stack gap="md">
            <Group className={styles.progressHeader} justify="space-between">
              <Text className={styles.progressText} size="sm" fw={600}>
                {t('check.questionProgress', { current: completedCount + 1, total: totalCount })}
              </Text>
              <Text className={styles.timer} size="xl" fw={700} c="blue">
                {formatTime(elapsedTime)}
              </Text>
            </Group>
            <Progress value={progress} size="sm" radius="xl" />
          </Stack>
        </Card>

        <Card className={styles.topicCard} shadow="sm" padding="lg" radius="md" withBorder>
          <Stack gap="lg">
            <Box>
              <Text size="sm" c="dimmed" fw={500} mb={4}>
                {t('check.topic')}: {currentQuestion.topicTitle}
              </Text>
              <Text size="sm" c="dimmed" fw={500} mb={8}>
                {t('check.subtopic')}: {currentQuestion.subtopicTitle}
              </Text>
              <Title className={styles.topicTitle} order={1}>
                {currentQuestion.questionTitle}
              </Title>
            </Box>

            <Box className={styles.questionsBox}>
              <Text className={styles.questionsTitle} fw={600} size="sm">
                {t('check.guidingQuestions')}
              </Text>
              <List
                className={styles.questionsList}
                spacing="xs"
                icon={
                  <ThemeIcon color="blue" size={20} radius="xl">
                    <IconQuestionMark size={12} />
                  </ThemeIcon>
                }
              >
                {GUIDING_QUESTIONS.slice(0, sessionData.numberOfQuestions).map((question) => (
                  <List.Item key={question.id}>{question.text}</List.Item>
                ))}
              </List>
            </Box>
          </Stack>
        </Card>

        <Group className={styles.navigationButtons} justify="space-between" mt="md">
          <Button
            onClick={handlePreviousQuestion}
            variant="outline"
            size="md"
            disabled={currentQuestionIndex === 0}
          >
            {t('common.back')}
          </Button>
          <Group gap="md">
            <Button
              onClick={finishCheck}
              variant="subtle"
              size="md"
              color="red"
            >
              {t('check.finishCheck')}
            </Button>
            <Button
              onClick={handleNextQuestion}
              size="md"
              disabled={currentQuestionIndex >= selectedQuestions.length - 1}
            >
              {t('check.nextQuestion')}
            </Button>
          </Group>
        </Group>
      </Box>
    </Box>
  );
}
