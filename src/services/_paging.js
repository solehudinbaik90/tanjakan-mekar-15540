export const rentang = (page, pageSize) => [(page - 1) * pageSize, page * pageSize - 1];
// buang karakter yang punya arti khusus di filter .or() PostgREST
export const aman = (q) => String(q || '').replace(/[,()%*\\]/g, ' ').trim();
