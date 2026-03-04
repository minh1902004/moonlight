/* eslint-disable */
import React, { useRef } from 'react';
import { Divider, Paper, Stack } from '@mantine/core';
import {
  FilterPanelHeader,
  FilterPanelHeaderLeft,
  FilterPanelHeaderRight,
  FilterPanelMain,
  FilterPanelMainLeft,
  FilterPanelMainRight
} from 'components';
import useAppStore from 'stores/use-app-store';

function FilterPanel() {
  const { activeFilterPanel } = useAppStore();

  const filterNameInputRef = useRef<HTMLInputElement | null>(null);

  if (!activeFilterPanel) {
    return null;
  }

  return (
    <Paper shadow="xs" p={0} style={{ borderRadius: 12, overflow: 'hidden', minWidth: 320 }}>
      <Stack spacing={0}>
      <div style={{ padding: '16px 20px', borderBottom: '1px solid #f0f0f0' }}>
        <FilterPanelHeader>
          <FilterPanelHeaderLeft
          filterNameInputRef={filterNameInputRef}
          />
          <FilterPanelHeaderRight
          filterNameInputRef={filterNameInputRef}
          />
        </FilterPanelHeader>
      </div>

      <Divider />

      <FilterPanelMain>
        <FilterPanelMainLeft/>
        <FilterPanelMainRight />
      </FilterPanelMain>
      </Stack>
    </Paper>
  );
}

export default React.memo(FilterPanel);
