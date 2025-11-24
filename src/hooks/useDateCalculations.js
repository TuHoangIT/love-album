import { useMemo } from 'react';

export const useDateCalculations = (anniversary, birthdayMonth, birthdayDay) => {
  const daysTogether = useMemo(() => {
    const start = new Date(anniversary);
    const now = new Date();
    return Math.floor((now - start) / (1000 * 60 * 60 * 24));
  }, [anniversary]);

  const daysToBirthday = useMemo(() => {
    const now = new Date();
    const year =
      now.getMonth() + 1 > birthdayMonth ||
      (now.getMonth() + 1 === birthdayMonth && now.getDate() > birthdayDay)
        ? now.getFullYear() + 1
        : now.getFullYear();
    const next = new Date(year, birthdayMonth - 1, birthdayDay);
    return Math.ceil((next - now) / (1000 * 60 * 60 * 24));
  }, [birthdayMonth, birthdayDay]);

  const monthsTogether = Math.floor(daysTogether / 30);
  const yearsTogether = (daysTogether / 365).toFixed(1);

  return {
    daysTogether,
    daysToBirthday,
    monthsTogether,
    yearsTogether,
  };
};
