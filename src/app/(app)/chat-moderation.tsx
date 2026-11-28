import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';

import { AppCard, AppPage, EmptyState } from '@/components/layout/AppPage';
import { useToast } from '@/components/toast/ToastProvider';
import {
  canReviewChatReports,
  loadChatModerationQueue,
  reviewChatMessageReport,
  type ChatModerationQueueItem,
} from '@/features/matches/match-chat-service';
import { translations } from '@/i18n';
import { useAppPreferences } from '@/preferences/AppPreferencesProvider';

type PageState = 'loading' | 'ready' | 'not_moderator' | 'error';

export default function ChatModerationScreen() {
  const { colors, locale } = useAppPreferences();
  const copy = translations[locale];
  const { showToast } = useToast();
  const [pageState, setPageState] = useState<PageState>('loading');
  const [reports, setReports] = useState<ChatModerationQueueItem[]>([]);
  const [actionReportId, setActionReportId] = useState<string | null>(null);

  const load = useCallback(async () => {
    setPageState('loading');
    try {
      if (!(await canReviewChatReports())) {
        setPageState('not_moderator');
        return;
      }
      setReports(await loadChatModerationQueue());
      setPageState('ready');
    } catch {
      setPageState('error');
    }
  }, []);

  useEffect(() => {
    let active = true;
    void canReviewChatReports()
      .then(async (allowed) => {
        if (!active) return;
        if (!allowed) {
          setPageState('not_moderator');
          return;
        }
        const queue = await loadChatModerationQueue();
        if (!active) return;
        setReports(queue);
        setPageState('ready');
      })
      .catch(() => {
        if (active) setPageState('error');
      });
    return () => {
      active = false;
    };
  }, []);

  const review = async (reportId: string, action: 'remove_message' | 'dismiss_report') => {
    setActionReportId(reportId);
    try {
      await reviewChatMessageReport(reportId, action);
      showToast(
        action === 'remove_message' ? copy.chatModerationRemoved : copy.chatModerationDismissed,
        'success',
      );
      await load();
    } catch {
      showToast(copy.chatModerationActionError, 'error');
    } finally {
      setActionReportId(null);
    }
  };

  return (
    <AppPage
      backHref="/settings"
      title={copy.chatModerationTitle}
      description={copy.chatModerationDescription}
    >
      {pageState === 'loading' ? (
        <AppCard>
          <ActivityIndicator accessibilityLabel={copy.chatModerationLoading} />
          <Text style={{ color: colors.textSecondary }}>{copy.chatModerationLoading}</Text>
        </AppCard>
      ) : pageState === 'not_moderator' ? (
        <EmptyState
          title={copy.chatModerationAccessDenied}
          description={copy.chatModerationAccessDeniedDescription}
        />
      ) : pageState === 'error' ? (
        <EmptyState
          title={copy.chatModerationLoadError}
          description={copy.chatModerationLoadErrorDescription}
        />
      ) : reports.length === 0 ? (
        <EmptyState title={copy.chatModerationEmpty} description={copy.chatModerationEmptyHelp} />
      ) : (
        reports.map((report) => (
          <AppCard key={report.report_id}>
            <Text
              accessibilityRole="header"
              style={{ color: colors.textPrimary, fontSize: 17, fontWeight: '800' }}
            >
              {report.match_title}
            </Text>
            <Text style={{ color: colors.textSecondary }}>
              {copy.chatModerationAuthor}: {report.message_author_name}
            </Text>
            <Text style={{ color: colors.textSecondary }}>
              {copy.chatModerationReason}:{' '}
              {report.reason === 'inappropriate'
                ? copy.chatReportInappropriate
                : report.reason === 'spam'
                  ? copy.chatReportSpam
                  : copy.chatReportHarassment}
            </Text>
            <Text style={{ color: colors.textSecondary }}>
              {copy.chatModerationReportedAt}:{' '}
              {new Intl.DateTimeFormat(locale === 'el' ? 'el-GR' : 'en-GB', {
                dateStyle: 'medium',
                timeStyle: 'short',
              }).format(new Date(report.reported_at))}
            </Text>
            <View style={{ borderLeftWidth: 3, borderLeftColor: colors.border, paddingLeft: 12 }}>
              <Text style={{ color: colors.textPrimary }}>{report.message_body}</Text>
            </View>
            {report.details ? (
              <Text style={{ color: colors.textSecondary }}>
                {copy.chatModerationDetails}: {report.details}
              </Text>
            ) : null}
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={copy.chatModerationRemove}
              disabled={actionReportId !== null}
              onPress={() => void review(report.report_id, 'remove_message')}
              style={{ minHeight: 48, justifyContent: 'center', opacity: actionReportId ? 0.5 : 1 }}
            >
              <Text style={{ color: colors.accentText, fontWeight: '700' }}>
                {copy.chatModerationRemove}
              </Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={copy.chatModerationDismiss}
              disabled={actionReportId !== null}
              onPress={() => void review(report.report_id, 'dismiss_report')}
              style={{ minHeight: 48, justifyContent: 'center', opacity: actionReportId ? 0.5 : 1 }}
            >
              <Text style={{ color: colors.textSecondary, fontWeight: '700' }}>
                {copy.chatModerationDismiss}
              </Text>
            </Pressable>
          </AppCard>
        ))
      )}
      {pageState === 'error' || pageState === 'not_moderator' ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={copy.chatModerationRetry}
          onPress={() => void load()}
          style={{ minHeight: 48, justifyContent: 'center', alignSelf: 'center' }}
        >
          <Text style={{ color: colors.accentText, fontWeight: '700' }}>
            {copy.chatModerationRetry}
          </Text>
        </Pressable>
      ) : null}
    </AppPage>
  );
}
