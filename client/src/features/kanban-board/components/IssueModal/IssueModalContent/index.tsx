import { Tabs } from '@mantine/core';
import { showNotification } from '@mantine/notifications';
import React, { useEffect } from 'react';
import { ExclamationMark, MessageCircle } from 'tabler-icons-react';

import { useGetComments } from 'api/comments';
import { useGetIssue } from 'api/issues/getIssue';
import { Column, User } from 'types';

import IssueComments from './IssueComments';
import IssueForm from './IssueForm';
import IssueModalSkeleton from './IssueModalSkeleton';
import ModalTitle from './ModalTitle';

type IssueModalContentProps = {
  selectedIssue: string;
  onCloseIssueModal: () => void;
  openDeleteModal: boolean;
  onOpenDeleteModal: () => void;
  onCloseDeleteModal: () => void;
  members: User<string>[];
  columns: Column[];
  orgId: string | undefined;
  projectId: string;
};

function IssueModalContent({
  selectedIssue,
  onCloseIssueModal,
  openDeleteModal,
  onOpenDeleteModal,
  onCloseDeleteModal,
  members,
  columns,
  orgId,
  projectId,
}: IssueModalContentProps) {
  const {
    data: issue,
    isLoading,
    isError,
  } = useGetIssue(selectedIssue, projectId);
  const { data: comments } = useGetComments(selectedIssue);

  useEffect(() => {
    if (isError) {
      showNotification({
        title: 'Unable to load issue',
        message: '',
        color: 'red',
        icon: <ExclamationMark />,
      });
      onCloseIssueModal();
    }
  }, [isError, onCloseIssueModal]);

  if (isLoading || isError) {
    return <IssueModalSkeleton />;
  }

  return (
    <>
      <ModalTitle
        onCloseIssueModal={onCloseIssueModal}
        openDeleteModal={openDeleteModal}
        onOpenDeleteModal={onOpenDeleteModal}
        onCloseDeleteModal={onCloseDeleteModal}
        issue={issue}
        orgId={orgId}
      />
      <IssueForm
        issue={issue}
        onCloseIssueModal={onCloseIssueModal}
        members={members}
        columns={columns}
        orgId={orgId}
      />
      <Tabs defaultValue="comments" mt="lg" keepMounted={false}>
        <Tabs.List>
          <Tabs.Tab value="comments" icon={<MessageCircle size={16} />}>
            {`Comments${comments ? ` (${comments.length})` : ''}`}
          </Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="comments" pt="md">
          <IssueComments issueId={issue._id} />
        </Tabs.Panel>
      </Tabs>
    </>
  );
}

export default IssueModalContent;
