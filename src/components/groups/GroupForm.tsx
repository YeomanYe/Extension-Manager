import React, { useState } from 'react';
import type { ExtensionGroup } from '../../types';
import { FormInput } from '../forms/FormInput';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';
import { GROUP_COLORS } from '../../constants';
import { GroupMemberSelect } from './GroupMemberSelect';

export interface GroupFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (group: Omit<ExtensionGroup, 'id' | 'createdAt' | 'updatedAt'>) => void;
  initialData?: ExtensionGroup;
  availableExtensionIds?: string[];
}

export const GroupForm: React.FC<GroupFormProps> = ({
  isOpen,
  onClose,
  onSubmit,
  initialData,
  availableExtensionIds = [],
}) => {
  const [name, setName] = useState(initialData?.name || '');
  const [description, setDescription] = useState(initialData?.description || '');
  const [color, setColor] = useState(initialData?.color || GROUP_COLORS[0].value);
  const [selectedExtensions, setSelectedExtensions] = useState<string[]>(
    initialData?.extensionIds || []
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      name,
      description,
      color,
      extensionIds: selectedExtensions,
      enabled: true,
      icon: undefined,
    });
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Group" size="md">
      <form onSubmit={handleSubmit}>
        <div className="form-demo">
          <FormInput
            label="Group Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Development"
            required
          />

          <FormInput
            label="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Optional description"
          />

          <div className="form-group">
            <label className="form-label">Color</label>
            <div className="color-picker">
              {GROUP_COLORS.map((c) => (
                <button
                  key={c.value}
                  type="button"
                  className={`color-option ${color === c.value ? 'active' : ''}`}
                  style={{ backgroundColor: c.value }}
                  onClick={() => setColor(c.value)}
                  title={c.name}
                />
              ))}
            </div>
          </div>

          <GroupMemberSelect
            availableExtensionIds={availableExtensionIds}
            selectedIds={selectedExtensions}
            onChange={setSelectedExtensions}
          />

          <div className="form-actions">
            <Button type="button" variant="secondary" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">
              {initialData ? 'Update' : 'Create'} Group
            </Button>
          </div>
        </div>
      </form>
    </Modal>
  );
};

export default GroupForm;
