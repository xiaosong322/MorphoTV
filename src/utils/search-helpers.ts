/**
 * 格式化时间为相对时间
 */
export const formatRelativeTime = (dateString: string): string => {
  const date = new Date(dateString);
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (diffInSeconds < 60) {
    return "刚刚";
  }

  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) {
    return `${diffInMinutes}分钟前`;
  }

  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) {
    return `${diffInHours}小时前`;
  }

  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays < 30) {
    return `${diffInDays}天前`;
  }

  const diffInMonths = Math.floor(diffInDays / 30);
  if (diffInMonths < 12) {
    return `${diffInMonths}个月前`;
  }

  const diffInYears = Math.floor(diffInMonths / 12);
  return `${diffInYears}年前`;
};

/**
 * 根据链接判断网盘平台
 */
export const getPlatformByUrl = (url: string): string => {
  try {
    const u = new URL(url);
    const host = u.hostname;
    if (/alipan\.com|aliyundrive\.com/.test(host)) return "阿里云网盘";
    if (/quark\.cn/.test(host)) return "夸克网盘";
    if (/baidu\.com/.test(host)) return "百度网盘";
    if (/189\.cn/.test(host)) return "天翼云网盘";
    if (/xunlei\.com/.test(host)) return "迅雷云盘";
    if (/123865\.com|123684\.com|123912\.com/.test(host)) return "123云盘";
    if (/139\.com/.test(host)) return "移动云盘";
    if (/uc\.cn/.test(host)) return "UC网盘";
    return host;
  } catch {
    return "未知平台";
  }
};

/**
 * 从AI响应文本中提取JSON
 */
export const extractJson = (text: string) => {
  const jsonRegex = /```(?:json)?\n?([\s\S]*?)\n?```/i;
  const match = text.match(jsonRegex);
  if (match && match[1]) {
    try {
      const jsonString = match[1].trim();
      return JSON.parse(jsonString);
    } catch {
      return null;
    }
  } else {
    try {
      return JSON.parse(text);
    } catch {
      return null;
    }
  }
};
