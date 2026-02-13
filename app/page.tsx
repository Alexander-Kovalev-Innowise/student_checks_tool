'use client';

import { allTopics } from '@/data/consts';
import { useTranslation } from '@/hooks/useTranslation';
import {
  Box,
  Button,
  Card,
  Checkbox,
  Group,
  NumberInput,
  Stack,
  Text,
  Title,
} from '@mantine/core';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import styles from './page.module.css';

export default function HomePage(): JSX.Element {
  const router = useRouter();
  const { t } = useTranslation();
  const [selectedTopicIds, setSelectedTopicIds] = useState<Set<string>>(
    new Set(),
  );
  const [numberOfQuestions, setNumberOfQuestions] = useState<number>(5);

  const handleTopicToggle = (topicId: string): void => {
    const newSelection = new Set(selectedTopicIds);
    if (newSelection.has(topicId)) {
      newSelection.delete(topicId);
    } else {
      newSelection.add(topicId);
    }
    setSelectedTopicIds(newSelection);
  };

  const handleSelectAll = (): void => {
    setSelectedTopicIds(new Set(allTopics.map((topic) => topic.id.toString())));
  };

  const handleDeselectAll = (): void => {
    setSelectedTopicIds(new Set());
  };

  const handleStartCheck = (): void => {
    if (selectedTopicIds.size === 0) {
      alert(t('home.selectAtLeastOne'));
      return;
    }

    const selectedTopics = allTopics.filter((topic) =>
      selectedTopicIds.has(topic.id.toString()),
    );

    const sessionData = {
      selectedTopics,
      numberOfQuestions,
    };

    sessionStorage.setItem('checkSession', JSON.stringify(sessionData));
    router.push('/warning');
  };

  return (
    <Box className={styles.container}>
      <Box className={styles.content}>
        <Box className={styles.header}>
          <Title className={styles.title} order={1}>
            {t('home.title')}
          </Title>
          <Text className={styles.subtitle}>
            {t('home.subtitle')}
          </Text>
        </Box>

        <Card className={styles.settingsCard} shadow="sm" padding="lg" radius="md" withBorder>
          <Stack gap="md">
            <Text size="sm" fw={600}>
              {t('home.numberOfQuestions')}
            </Text>
            <NumberInput
              value={numberOfQuestions}
              onChange={(value: string | number) =>
                setNumberOfQuestions(typeof value === 'number' ? value : 5)
              }
              min={1}
              max={20}
              size="md"
            />
          </Stack>
        </Card>

        <Card className={styles.topicsCard} shadow="sm" padding="lg" radius="md" withBorder>
          <Box className={styles.topicsHeader}>
            <Title order={2}>{t('home.selectTopics')}</Title>
            <Group gap="xs">
              <Button
                variant="subtle"
                size="xs"
                onClick={handleSelectAll}
                className={styles.actionButton}
              >
                {t('common.selectAll')}
              </Button>
              <Button
                variant="subtle"
                size="xs"
                onClick={handleDeselectAll}
                className={styles.actionButton}
              >
                {t('common.deselectAll')}
              </Button>
            </Group>
          </Box>
          <Box className={styles.topicsList}>
            {allTopics.map((topic) => (
              <Box
                key={topic.id}
                className={`${styles.topicItem} ${
                  selectedTopicIds.has(topic.id.toString()) ? styles.topicItemSelected : ''
                }`}
                onClick={() => handleTopicToggle(topic.id.toString())}
              >
                <Checkbox
                  checked={selectedTopicIds.has(topic.id.toString())}
                  onChange={() => handleTopicToggle(topic.id.toString())}
                  mt={4}
                />
                <Box className={styles.topicContent}>
                  <Text className={styles.topicTitle} fw={600}>
                    {topic.topic}
                  </Text>
                  <Text className={styles.topicDescription} size="sm">
                    {topic.content.map((content) => content.subtopic).join(', ')}
                  </Text>
                </Box>
              </Box>
            ))}
          </Box>
        </Card>

        <Box className={styles.startButton}>
          <Button
            onClick={handleStartCheck}
            disabled={selectedTopicIds.size === 0}
            size="lg"
            fullWidth
          >
            {t('home.startCheck')} ({selectedTopicIds.size} {t('home.topicsSelected')})
          </Button>
        </Box>
      </Box>
    </Box>
  );
}
