import React, { useState } from 'react';
import type { ScheduleRule } from '@/types';
import { FormInput } from '@/components/forms/FormInput';
import { FormSelect } from '@/components/forms/FormSelect';
import { RadioGroup } from '@/components/forms/Radio';
import { DaySelector } from '@/components/forms/DaySelector';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { useGroups } from '@/stores';

export interface ScheduleFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (rule: Omit<ScheduleRule, 'id' | 'createdAt' | 'updatedAt'>) => void;
  initialData?: ScheduleRule;
}

const ACTION_OPTIONS = [
  { value: 'enable', label: 'Enable' },
  { value: 'disable', label: 'Disable' },
];

export const ScheduleForm: React.FC<ScheduleFormProps> = ({
  isOpen,
  onClose,
  onSubmit,
  initialData,
}) => {
  const [name, setName] = useState(initialData?.name || '');
  const [timeBegin, setTimeBegin] = useState(initialData?.timeBegin || '09:00');
  const [timeEnd, setTimeEnd] = useState(initialData?.timeEnd || '18:00');
  const [repeatDays, setRepeatDays] = useState<number[]>(
    initialData?.repeatDays || [1, 2, 3, 4, 5]
  );
  const [action, setAction] = useState<'enable' | 'disable'>(
    initialData?.action || 'enable'
  );
  const [groupId, setGroupId] = useState(initialData?.groupId || '');

  const groups = useGroups();
  const groupOptions = [
    { value: '', label: 'All Extensions' },
    ...groups.map((g) => ({ value: g.id, label: g.name })),
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      name,
      timeBegin,
      timeEnd,
      repeatDays,
      action,
      groupId: groupId || undefined,
      extensionIds: undefined,
      enabled: true,
      type: 'schedule',
    });
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Schedule Rule" size="md">
      <form onSubmit={handleSubmit}>
        <div className="form-demo">
          <FormInput
            label="Rule Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Work Hours"
            required
          />

          <div className="form-row">
            <FormInput
              label="Start Time"
              type="time"
              value={timeBegin}
              onChange={(e) => setTimeBegin(e.target.value)}
            />
            <FormInput
              label="End Time"
              type="time"
              value={timeEnd}
              onChange={(e) => setTimeEnd(e.target.value)}
            />
          </div>

          <DaySelector
            label="Repeat Days"
            selectedDays={repeatDays}
            onChange={setRepeatDays}
          />

          <RadioGroup
            label="Action"
            options={ACTION_OPTIONS}
            value={action}
            onChange={(v) => setAction(v as 'enable' | 'disable')}
          />

          <FormSelect
            label="Apply To"
            options={groupOptions}
            value={groupId}
            onChange={setGroupId}
            placeholder="Select a group..."
          />

          <div className="form-actions">
            <Button type="button" variant="secondary" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">
              {initialData ? 'Update' : 'Create'} Rule
            </Button>
          </div>
        </div>
      </form>
    </Modal>
  );
};

export default ScheduleForm;
