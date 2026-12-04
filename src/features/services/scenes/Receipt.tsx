import { sceneColors } from '@/features/services/scenes/scene-colors';

interface ReceiptProps {
  amount: string;
  amountColor: string;
}

const { ink } = sceneColors;

// A paper receipt that hangs down from the origin, the slot of the checkout robot.
export function Receipt({ amount, amountColor }: ReceiptProps) {
  return (
    <g>
      <path
        d="M -40 0 L 40 0 L 40 88 L 30 82 L 20 88 L 10 82 L 0 88 L -10 82 L -20 88 L -30 82 L -40 88 Z"
        fill={sceneColors.paper}
        stroke={ink}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <text y="18" textAnchor="middle" fontSize="10" fontWeight="900" fill={ink} letterSpacing="1.5">
        RECEIPT
      </text>
      <text y="36" textAnchor="middle" fontSize="11" fontWeight="700" fill={ink}>
        Laptop
      </text>
      <text y="58" textAnchor="middle" fontSize="16" fontWeight="900" fill={amountColor}>
        {amount}
      </text>
      <text y="74" textAnchor="middle" fontSize="11" fontWeight="900" fill={sceneColors.success}>
        PAID
      </text>
    </g>
  );
}
