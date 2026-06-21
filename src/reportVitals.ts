import { onCLS, onFCP, onINP, onLCP, onTTFB, Metric } from 'web-vitals';
import { WebVitalsMetric } from './types';

const vitals: { [key: string]: WebVitalsMetric } = {};

const logMetric = (metric: Metric) => {
  vitals[metric.name] = metric as WebVitalsMetric;
  console.clear(); // Clear console to show latest values
  console.table(Object.values(vitals).map(({ name, value, delta, id }) => ({
    Metric: name,
    Value: value.toFixed(2),
    Delta: delta.toFixed(2),
    ID: id,
  })));
};

export const reportVitals = () => {
  onCLS(logMetric);
  onFCP(logMetric);
  onINP(logMetric);
  onLCP(logMetric);
  onTTFB(logMetric);
};
