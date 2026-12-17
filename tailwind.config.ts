import type { Config } from 'tailwindcss';
export default { content: ['./app/**/*.tsx','./components/**/*.tsx','./lib/**/*.ts'], theme: { extend: {
 colors: { navy:'#000435', deep:'#101B36', emerald:'#19B77A', soft:'#F4F6FA', steel:'#A6B2C5', ink:'#101828' },
 fontFamily: { display:['var(--f-display)'], sans:['var(--f-body)'], mono:['var(--f-mono)'] } } }, plugins: [] } satisfies Config;
