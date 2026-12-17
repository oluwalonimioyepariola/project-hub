import { Card, Tooltip } from '@mantine/core';
import { useIsMutating } from '@tanstack/react-query';
import React, { useState } from 'react';
import { Droppable } from 'react-beautiful-dnd';
import { useSearchParams } from 'react-router-dom';
import { CircleCheck } from 'tabler-icons-react';

import { Column, Issue, User } from 'types';
import { toIssueStatus } from 'utils/columns';

import ColumnMenu from '../ColumnManagement/ColumnMenu';
import CreateIssueBtn from './CreateIssueBtn';
import CreateIssueForm from './CreateIssueForm';
import IssueCard from './IssueCard';
import styles from './KanbanCard.module.css';

export const ISSUE_DND_TYPE = 'ISSUE';

type KanbanCardProps = {
  column: Column;
  // Issues to display (after filters); column.issues holds all of them
  issues: Issue[];
  columns: Column[];
  canManageColumns: boolean;
  projectId: string | undefined;
  userId: string;
  members: User<string>[];
  orgId: string | undefined;
  isDemoUser: boolean;
};

function KanbanCard({
  column,
  issues,
  columns,
  canManageColumns,
  projectId,
  userId,
  members,
  orgId,
  isDemoUser,
}: KanbanCardProps) {
  const setSearchParams = useSearchParams()[1];
  const isMutating = useIsMutating();
  const [openCreateIssueForm, setOpenCreateIssueForm] = useState(false);

  const onOpenCreateIssueForm = () => {
    setOpenCreateIssueForm(true);
  };

  const onCloseCreateIssueForm = () => {
    setOpenCreateIssueForm(false);
  };

  return (
    <div className={styles.column}>
      <Card p={5} radius="md" className={styles.card}>
        <div className={styles.header}>
          <h2 className={styles.title}>
            <span className={styles.name}>{column.name}</span>
            <span>{issues.length}</span>
            {column.isDoneColumn && (
              <Tooltip
                label="Completion column: issues here count as done"
                withArrow
                openDelay={300}
              >
                <span className={styles.done}>
                  <CircleCheck size={16} aria-label="Completion column" />
                </span>
              </Tooltip>
            )}
          </h2>
          {canManageColumns && projectId && (
            <ColumnMenu
              column={column}
              columns={columns}
              projectId={projectId}
              orgId={orgId}
            />
          )}
        </div>
        <Droppable droppableId={column._id} type={ISSUE_DND_TYPE}>
          {(provided, snapshot) => (
            <div
              ref={provided.innerRef}
              {...provided.droppableProps}
              className={
                snapshot.isDraggingOver
                  ? `${styles['issues-container']} ${styles.over}`
                  : styles['issues-container']
              }
            >
              {issues.map((issue, issueIndex) => (
                <IssueCard
                  key={issue._id}
                  id={issue._id}
                  index={issueIndex}
                  title={issue.title}
                  type={issue.type}
                  priority={issue.priority}
                  assigneeId={issue.assignee}
                  members={members}
                  onClick={() => {
                    if (isMutating > 0) return;
                    setSearchParams({ selectedIssue: issue._id });
                  }}
                />
              ))}
              {provided.placeholder}
              {!openCreateIssueForm && (
                <CreateIssueBtn onOpenCreateIssueForm={onOpenCreateIssueForm} />
              )}
              {openCreateIssueForm && (
                <CreateIssueForm
                  onCloseCreateIssueForm={onCloseCreateIssueForm}
                  status={toIssueStatus(column.name)}
                  columnId={column._id}
                  projectId={projectId}
                  userId={userId}
                  orgId={orgId}
                  isDemoUser={isDemoUser}
                />
              )}
            </div>
          )}
        </Droppable>
      </Card>
    </div>
  );
}

export default KanbanCard;
