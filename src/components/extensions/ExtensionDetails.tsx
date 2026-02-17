import React from 'react';
import type { ExtensionInfo } from '../../types';
import { ExtensionIcon } from './ExtensionIcon';

export interface ExtensionDetailsProps {
  extension: ExtensionInfo;
  className?: string;
}

export const ExtensionDetails: React.FC<ExtensionDetailsProps> = ({
  extension,
  className = '',
}) => {
  return (
    <div className={`extension-details ${className}`}>
      <div className="details-header">
        <ExtensionIcon iconUrl={extension.iconUrl} name={extension.name} size="lg" />
        <div className="details-title">
          <h3>{extension.name}</h3>
          <span className="details-version">v{extension.version}</span>
        </div>
      </div>

      {extension.description && (
        <div className="details-section">
          <h4>Description</h4>
          <p>{extension.description}</p>
        </div>
      )}

      <div className="details-section">
        <h4>Permissions</h4>
        {extension.permissions.length > 0 ? (
          <ul className="permissions-list">
            {extension.permissions.map((perm) => (
              <li key={perm}>{perm}</li>
            ))}
          </ul>
        ) : (
          <p className="no-permissions">No special permissions</p>
        )}
      </div>

      {extension.homepageUrl && (
        <div className="details-section">
          <h4>Homepage</h4>
          <a href={extension.homepageUrl} target="_blank" rel="noopener noreferrer">
            {extension.homepageUrl}
          </a>
        </div>
      )}

      <div className="details-meta">
        <div className="meta-item">
          <span className="meta-label">Installed</span>
          <span className="meta-value">
            {new Date(extension.installTime).toLocaleDateString()}
          </span>
        </div>
        <div className="meta-item">
          <span className="meta-label">Updated</span>
          <span className="meta-value">
            {new Date(extension.updateTime).toLocaleDateString()}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ExtensionDetails;
