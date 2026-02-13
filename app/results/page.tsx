'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Title,
  Text,
  Card,
  Button,
  Stack,
  SimpleGrid,
  Table,
  Box,
} from '@mantine/core';
import { TopicResult } from '@/types/topic';
import { useTranslation } from '@/hooks/useTranslation';
import styles from './page.module.css';

export default function ResultsPage(): JSX.Element {
  const router = useRouter();
  const { t } = useTranslation();
  const [results, setResults] = useState<TopicResult[]>([]);

  useEffect(() => {
    const stored = sessionStorage.getItem('checkSession');
    if (!stored) {
      router.push('/');
      return;
    }

    const data = JSON.parse(stored);
    if (!data.results || data.results.length === 0) {
      router.push('/');
      return;
    }

    setResults(data.results);
  }, [router]);

  const formatTime = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    if (hours > 0) {
      return `${hours}h ${mins}m ${secs}s`;
    }
    return `${mins}m ${secs}s`;
  };

  const totalTime = results.reduce(
    (sum: number, result: TopicResult) => sum + result.timeSpent,
    0,
  );
  const averageTime = results.length > 0 ? totalTime / results.length : 0;

  const handleRestart = (): void => {
    sessionStorage.removeItem('checkSession');
    router.push('/');
  };

  if (results.length === 0) {
    return (
      <Box className={styles.container}>
        <Text c="dimmed">{t('common.loading')}</Text>
      </Box>
    );
  }

  const rows = results.map((result: TopicResult, index: number) => (
    <Table.Tr key={`${result.topicId}-${result.subtopicId}-${result.questionId}`} className={styles.tableRow}>
      <Table.Td className={styles.tableCell}>{index + 1}</Table.Td>
      <Table.Td className={`${styles.tableCell} ${styles.tableCellTitle}`}>
        <Box>
          <Text fw={600} size="sm">{result.topicTitle}</Text>
          <Text size="xs" c="dimmed" mt={4}>{result.subtopicTitle}</Text>
          <Text size="sm" mt={4}>{result.questionTitle}</Text>
        </Box>
      </Table.Td>
      <Table.Td className={`${styles.tableCell} ${styles.tableCellRight}`}>
        {formatTime(result.timeSpent)}
      </Table.Td>
    </Table.Tr>
  ));

  return (
    <Box className={styles.container}>
      <Box className={styles.content}>
        <Box className={styles.header}>
          <Title className={styles.title} order={1}>
            {t('results.title')}
          </Title>
          <Text className={styles.subtitle} size="lg" c="dimmed">
            {t('results.subtitle')}
          </Text>
        </Box>

        <SimpleGrid cols={{ base: 1, md: 3 }} spacing="md" mb="lg">
          <Card className={styles.statCard} shadow="sm" padding="lg" radius="md" withBorder>
            <Text className={styles.statValue} size="xl" fw={700} c="blue">
              {results.length}
            </Text>
            <Text className={styles.statLabel} c="dimmed">
              {t('results.questionsCompleted')}
            </Text>
          </Card>
          <Card className={styles.statCard} shadow="sm" padding="lg" radius="md" withBorder>
            <Text className={styles.statValue} size="xl" fw={700} c="blue">
              {formatTime(totalTime)}
            </Text>
            <Text className={styles.statLabel} c="dimmed">
              {t('results.totalTime')}
            </Text>
          </Card>
          <Card className={styles.statCard} shadow="sm" padding="lg" radius="md" withBorder>
            <Text className={styles.statValue} size="xl" fw={700} c="blue">
              {formatTime(Math.round(averageTime))}
            </Text>
            <Text className={styles.statLabel} c="dimmed">
              {t('results.averageTime')}
            </Text>
          </Card>
        </SimpleGrid>

        <Card className={styles.resultsCard} shadow="sm" padding="lg" radius="md" withBorder>
          <Stack gap="md">
            <Title order={2}>{t('results.detailedStats')}</Title>
            <Table className={styles.table} striped highlightOnHover>
              <Table.Thead className={styles.tableHeader}>
                <Table.Tr>
                  <Table.Th className={styles.tableHeaderCell}>{t('results.questionNumber')}</Table.Th>
                  <Table.Th className={styles.tableHeaderCell}>{t('results.question')}</Table.Th>
                  <Table.Th className={`${styles.tableHeaderCell} ${styles.tableHeaderCellRight}`}>
                    {t('results.timeSpent')}
                  </Table.Th>
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                {rows}
                <Table.Tr className={styles.tableFooter}>
                  <Table.Td colSpan={2} className={styles.tableFooterCell}>
                    {t('results.total')}
                  </Table.Td>
                  <Table.Td className={`${styles.tableFooterCell} ${styles.tableFooterCellRight}`}>
                    {formatTime(totalTime)}
                  </Table.Td>
                </Table.Tr>
              </Table.Tbody>
            </Table>
          </Stack>
        </Card>

        <Box className={styles.restartButton}>
          <Button onClick={handleRestart} size="lg" fullWidth>
            {t('results.startNewCheck')}
          </Button>
        </Box>
      </Box>
    </Box>
  );
}

