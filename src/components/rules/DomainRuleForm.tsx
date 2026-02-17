import React, { useState } from 'react';
import type { DomainRule } from '../../types';
import { FormInput } from '../forms/FormInput';
import { RadioGroup } from '../forms/Radio';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';

export interface DomainRuleFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (rule: Omit<DomainRule, 'id' | 'createdAt' | 'updatedAt'>) => void;
  initialData?: DomainRule;
}

const ACTION_OPTIONS = [
  { value: 'enable', label: 'Enable' },
  { value: 'disable', label: 'Disable' },
];

export const DomainRuleForm: React.FC<DomainRuleFormProps> = ({
  isOpen,
  onClose,
  onSubmit,
  initialData,
}) => {
  const [name, setName] = useState(initialData?.name || '');
  const [patterns, setPatterns] = useState(initialData?.patterns.join('\n') || '');
  const [action, setAction] = useState<'enable' | 'disable'>(initialData?.action || 'enable');
  const [priority, setPriority] = useState(initialData?.priority || 0);
  const [groupId, setGroupId] = useState(initialData?.groupId || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const patternList = patterns
      .split('\n')
      .map((p) => p.trim())
      .filter((p) => p.length > 0);

    onSubmit({
      name,
      patterns: patternList,
      action,
      priority,
      groupId: groupId || undefined,
      enabled: true,
      type: 'domain',
    });
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Domain Rule" size="md">
      <form onSubmit={handleSubmit}>
        <div className="form-demo">
          <FormInput
            label="Rule Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., GitHub Mode"
            required
          />

          <FormInput
            label="Domain Patterns (one per line)"
            value={patterns}
            onChange={(e) => setPatterns(e.target.value)}
            placeholder="github.com/*&#10;github.io/*"
            rows={3}
          />

          <RadioGroup
            label="Action"
            options={ACTION_OPTIONS}
            value={action}
            onChange={(v) => setAction(v as 'enable' | 'disable')}
          />

          <FormInput
            label="Priority"
            type="number"
            value={priority.toString()}
            onChange={(e) => setPriority(parseInt(e.target.value, 10) || 0)}
            placeholder="0"
          />

          <FormInput
            label="Apply To Group"
            value={groupId}
            onChange={(e) => setGroupId(e.target.value)}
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

export default DomainRuleForm;
