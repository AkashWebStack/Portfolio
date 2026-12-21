import data from 'data';
import Icon from './Icon';

export default function DownloadLink({ className, label, iconClass = '' }) {
  return (
    <a
      className={className}
      href={data.profile.resumePath}
      download={data.profile.resumeDownloadName}
    >
      <Icon name="download" className={iconClass} />
      <span>{label}</span>
    </a>
  );
}
