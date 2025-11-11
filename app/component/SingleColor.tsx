import { toast } from 'react-toastify';
import { IColor } from './ColorLists';

interface ISingleColorProps {
  index: number;
  color: IColor;
}

const SingleColor: React.FC<ISingleColorProps> = ({ index, color }) => {
  const { hex, weight } = color;

  const saveToClipboard = async () => {
    if (navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(`#${hex}`);
        toast.success('Color copied to clipboard');
      } catch (error) {
        if (error instanceof Error) {
          toast.error(error.message);
        } else {
          toast.error('Something went wrong');
        }
      }
    }
  };

  return (
    <article
      className={`color ${index > 10 ? 'color-light' : ''}`}
      style={{ background: `#${hex}` }}
      onClick={saveToClipboard}
    >
      <p className="percent-value">{weight}%</p>
      <p className="color-value">#{hex}</p>
    </article>
  );
};

export default SingleColor;
