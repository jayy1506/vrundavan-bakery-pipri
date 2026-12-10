export function getTodayDateString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getNextSaturdayDateString() {
  const now = new Date();
  const dayOfWeek = now.getDay(); // 0 = Sun, 6 = Sat
  const daysUntilSaturday = dayOfWeek === 6 ? 7 : (6 - dayOfWeek + 7) % 7;
  const target = new Date(now);
  target.setDate(now.getDate() + daysUntilSaturday);
  const year = target.getFullYear();
  const month = String(target.getMonth() + 1).padStart(2, '0');
  const day = String(target.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function formatTime12Hour(time24, { compact = false } = {}) {
  if (!time24 || !time24.includes(':')) return '';
  const [hoursStr, minutesStr] = time24.split(':');
  const hours = Number(hoursStr);
  const minutes = Number(minutesStr);
  if (Number.isNaN(hours) || Number.isNaN(minutes)) return '';

  const period = hours >= 12 ? (compact ? 'pm' : 'PM') : (compact ? 'am' : 'AM');
  const hour12 = hours % 12 === 0 ? 12 : hours % 12;

  if (compact && minutes === 0) {
    return `${hour12} ${period}`;
  }
  return `${hour12}:${String(minutes).padStart(2, '0')} ${period}`;
}

export function formatPickupDateForMessage(dateStr) {
  if (!dateStr) return '';
  const [year, month, day] = dateStr.split('-').map(Number);
  if (!year || !month || !day) return dateStr;

  const target = new Date(year, month - 1, day);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const diffDays = Math.round((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  const weekday = target.toLocaleDateString('en-IN', { weekday: 'long' });

  if (diffDays >= 0 && diffDays <= 7) {
    return weekday;
  }

  const shortDate = target.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
  });
  return `${weekday} (${shortDate})`;
}

export function formatPickupDateReadable(dateStr) {
  if (!dateStr) return '';
  const [year, month, day] = dateStr.split('-').map(Number);
  if (!year || !month || !day) return dateStr;
  const target = new Date(year, month - 1, day);
  return target.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function validateEnquiryForm(form) {
  const errors = {};
  const todayStr = getTodayDateString();

  if (!form.flavour) {
    errors.flavour = 'Please choose a cake flavour.';
  }

  if (!form.weight) {
    errors.weight = 'Please select a cake weight.';
  } else if (form.weight === 'Custom weight' && form.customWeight && form.customWeight.trim().length > 30) {
    errors.customWeight = 'Keep custom weight under 30 characters.';
  }

  if (!form.pickupDate) {
    errors.pickupDate = 'Please select a pickup date.';
  } else if (form.pickupDate < todayStr) {
    errors.pickupDate = 'Pickup date cannot be in the past.';
  }

  if (!form.pickupTime) {
    errors.pickupTime = 'Please select a pickup time.';
  }

  const trimmedMessage = (form.cakeMessage || '').trim();
  if (!trimmedMessage) {
    errors.cakeMessage = 'Please enter a message to write on the cake.';
  } else if (trimmedMessage.length > 50) {
    errors.cakeMessage = 'Cake message must be 50 characters or fewer.';
  }

  if (form.notes && form.notes.length > 250) {
    errors.notes = 'Additional notes must be 250 characters or fewer.';
  }

  return errors;
}

export function buildWhatsAppMessage(form) {
  const weightLabel =
    form.weight === 'Custom weight' && form.customWeight?.trim()
      ? form.customWeight.trim()
      : form.weight;

  const dateLabel = formatPickupDateForMessage(form.pickupDate);
  const timeLabel = formatTime12Hour(form.pickupTime, { compact: true });
  const cakeMessage = (form.cakeMessage || '').trim();
  const notes = (form.notes || '').trim();

  const lines = [
    'Hello Vrundavan Bakery!',
    '',
    `${weightLabel} ${form.flavour} cake ${dateLabel} ${timeLabel} pickup ke liye available hai?`,
    '',
    `"${cakeMessage}" likhna hai.`,
  ];

  if (notes) {
    lines.push('', `Notes: ${notes}`);
  }

  lines.push('', 'Final price bata dijiye.', '', 'Thank you!');

  return lines.join('\n');
}

export async function copyTextToClipboard(text) {
  if (typeof navigator !== 'undefined' && navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to legacy textarea fallback
    }
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const copied = document.execCommand('copy');
    document.body.removeChild(textarea);
    return copied;
  } catch {
    return false;
  }
}
