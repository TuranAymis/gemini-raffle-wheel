import React from 'react';
import Wheel from '../components/Wheel';
import { SegmentType, type WheelSegment } from '../types';
import { cardClass, type ToolProps } from './shared';

interface ToolWheelProps extends Pick<ToolProps, 't' | 'theme'> {
  slices: readonly { label: string; color: string }[];
  spinning: boolean;
  setSpinning: (spinning: boolean) => void;
  /** Called with the place of the slice the wheel stopped on. */
  onResult: (index: number) => void;
}

/** The site's own wheel, for a tool with a ready list. */
const ToolWheel: React.FC<ToolWheelProps> = ({ t, theme, slices, spinning, setSpinning, onResult }: ToolWheelProps) => {
  const segments = slices.map((slice): WheelSegment => ({ ...slice, type: SegmentType.PARTICIPANT }));
  return (
    <Wheel
      segments={segments}
      onResult={(segment: WheelSegment) => onResult(segments.indexOf(segment))}
      spinning={spinning}
      setSpinning={setSpinning}
      labels={{ spin: t('wheel.spin'), spinning: t('wheel.spinning') }}
      theme={theme}
    />
  );
};

export const ResultLine: React.FC<{ label: string; value: string | null }> = ({ label, value }: { label: string; value: string | null }) => (
  <div role="status" data-testid="tool-result" className={`min-h-[7rem] text-center ${cardClass}`}>
    {value && (
      <>
        <p className="text-label-md text-ink-secondary [overflow-wrap:anywhere]">{label}</p>
        <p className="mt-xs font-display text-headline-lg motion-safe:animate-modal-in">{value}</p>
      </>
    )}
  </div>
);

export default ToolWheel;
