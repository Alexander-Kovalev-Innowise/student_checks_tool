'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import {
  Title,
  Text,
  Card,
  Button,
  Stack,
  Group,
  List,
  ThemeIcon,
  Box,
} from '@mantine/core';
import { IconAlertTriangle, IconCheck } from '@tabler/icons-react';
import { Topic } from '@/types/topic';
import { useTranslation } from '@/hooks/useTranslation';
import styles from './page.module.css';

interface SessionData {
  selectedTopics: Topic[];
  numberOfQuestions: number;
}

export default function WarningPage(): JSX.Element {
  const router = useRouter();
  const { t } = useTranslation();
  const [sessionData, setSessionData] = useState<SessionData | null>(null);

  useEffect(() => {
    const stored = sessionStorage.getItem('checkSession');
    if (!stored) {
      router.push('/');
      return;
    }
    setSessionData(JSON.parse(stored));
  }, [router]);

  const handleStart = (): void => {
    router.push('/check');
  };

  const handleBack = (): void => {
    router.push('/');
  };

  if (!sessionData) {
    return (
      <Box className={styles.container}>
        <Text c="dimmed">{t('common.loading')}</Text>
      </Box>
    );
  }

  return (
    <Box className={styles.container}>
      <Box className={styles.content}>
        <Card className={styles.card} shadow="sm" padding="lg" radius="md" withBorder>
          <Stack gap="lg">
            <Box className={styles.iconContainer}>
              <IconAlertTriangle className={styles.icon} />
            </Box>
            <Title order={1}>{t('warning.title')}</Title>
            <Text size="lg" c="dimmed">
              {t('warning.subtitle')}
            </Text>

            <Box className={styles.warningBox}>
              <List
                className={styles.warningList}
                spacing="md"
                size="sm"
                icon={
                  <ThemeIcon color="yellow" size={20} radius="xl">
                    <IconCheck size={12} />
                  </ThemeIcon>
                }
              >
                <List.Item>{t('warning.cameraReady')}</List.Item>
                <List.Item>{t('warning.readyToAnswer')}</List.Item>
                <List.Item>
                  {t('warning.topicsSelected', { count: sessionData.selectedTopics.length })}
                </List.Item>
              </List>
            </Box>

            <Group className={styles.actions}>
              <Button variant="outline" onClick={handleBack} size="md">
                {t('common.back')}
              </Button>
              <Button onClick={handleStart} size="md">
                {t('warning.startCheck')}
              </Button>
            </Group>
          </Stack>
        </Card>
      </Box>
    </Box>
  );
}
