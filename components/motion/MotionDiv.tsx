'use client';

import { motion } from 'framer-motion';
import type { ComponentProps } from 'react';

export const MotionDiv = (props: ComponentProps<typeof motion.div>) => (
  <motion.div {...props} />
);
