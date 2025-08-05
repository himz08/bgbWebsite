import React from 'react';
import styles from './index.module.scss';

function BenefitsCard({
  children,
  className = '',
  ...props
}) {
  return (
    <div
      className={`${styles.benefitCard} ${className}`}
      {...props}
    >
      <div>
        {children}
      </div>
    </div>
  );
}

export default BenefitsCard;
