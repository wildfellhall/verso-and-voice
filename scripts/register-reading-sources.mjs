import {books} from '../src/books.ts';
import {writeFileSync} from 'node:fs';
const register=books.map(book=>({id:book.id,edition:book.source.match(/(?:epub|files)\/(\d+)/)[1],source:book.source,delivery:'on-demand, memory only',api:`/api/gutenberg/books/${book.source.match(/(?:epub|files)\/(\d+)/)[1]}/section`}));
writeFileSync('research/gutenberg/reading-text-register.json',JSON.stringify(register,null,2)+'\n');
console.log('Registered',register.length,'on-demand editions. No book files downloaded or copied.');
