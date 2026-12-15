export const MIN_MINUTES = 15;
export const DEFAULT_MAX_MINUTES = 120;
export const MAX_MINUTES_BY_ROOM = {
  'Phòng Mai': 240,
};

export function getMaxMinutes(roomName) {
  return MAX_MINUTES_BY_ROOM[roomName] ?? DEFAULT_MAX_MINUTES;
}

const toMinutes = (time) => {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
};

export function checkDuration(startTime, endTime, roomName) {
  const length = toMinutes(endTime) - toMinutes(startTime);
  if (Number.isNaN(length) || length < MIN_MINUTES) {
    return 'Mỗi lịch cần dài ít nhất 15 phút';
  }
  const maxMinutes = getMaxMinutes(roomName);
  if (length > maxMinutes) {
    const maxHours = maxMinutes / 60;
    return roomName
      ? `Mỗi lịch ở ${roomName} dài tối đa ${maxHours} giờ`
      : `Mỗi lịch dài tối đa ${maxHours} giờ`;
  }
  return null;
}
