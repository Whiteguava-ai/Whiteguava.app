import { getRole } from '@/data/roles';
import { isSameOrigin } from '@/lib/ai/guard';
import { isEmail, MAIL_FROM, MAIL_TO, mailer } from '@/lib/mail';
import { clientKey, isRateLimited } from '@/lib/rate-limit';
import { extensionOf, looksRight, RESUME_MAX, RESUME_TYPES, resumeProblem } from '@/lib/resume';

const no = (error: string, status = 400) => Response.json({ error }, { status });

/** A job application: emailed to the team with the resume attached and the role in the subject. */
export async function POST(request: Request) {
  if (!isSameOrigin(request)) return no('Forbidden.', 403);
  if (isRateLimited(`apply:${clientKey(request)}`, 5, 10 * 60_000)) return no('Too many applications in a short time. Please try again in a few minutes.', 429);
  if (Number(request.headers.get('content-length') ?? 0) > RESUME_MAX + 100_000) return no('That file is over 4 MB. Please save a smaller copy.', 413);
  const form = await request.formData().catch(() => null);
  if (!form) return no('We could not read that. Please try again.');

  const line = (k: string, max: number) => String(form.get(k) ?? '').replace(/\s+/g, ' ').trim().slice(0, max);
  const long = (k: string) => String(form.get(k) ?? '').trim().slice(0, 1500);
  if (line('website', 200)) return Response.json({ ok: true });

  const role = getRole(line('role', 80));
  const name = line('name', 120);
  const email = line('email', 160);
  const file = form.get('resume');
  if (!role) return no('That role is no longer open.');
  if (name.length < 2 || !isEmail(email)) return no('Please add your name and a valid email address.');
  if (form.get('agree') !== 'yes') return no('Please tick the box so we may use your details.');
  if (!(file instanceof File)) return no('Please add your resume.');
  const problem = resumeProblem(file);
  if (problem) return no(problem);
  const ext = extensionOf(file.name);
  const content = Buffer.from(await file.arrayBuffer());
  if (!looksRight(ext, content)) return no('That file does not look like a PDF or Word document. Please try another copy.');

  const text = [
    `Role: ${role.title} (${role.typeLabel})`,
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${line('phone', 40) || '-'}`,
    `Portfolio or LinkedIn: ${line('link', 300) || '-'}`,
    `Can start: ${line('start', 60) || '-'}`,
    ...role.ask.flatMap((a, i) => ['', a.q, long(`answer${i}`) || '-']),
    '', 'What we should know:', long('note') || '-',
    '', 'The resume is attached. Press Reply to write to the applicant.',
  ].join('\n');

  try {
    await mailer().sendMail({
      from: MAIL_FROM,
      to: MAIL_TO,
      replyTo: email,
      subject: `${role.title}: application from ${name}`,
      text,
      attachments: [{ filename: `${name.replace(/[^\p{L}\p{M}\p{N} ]/gu, '').trim() || 'Applicant'} - ${role.title}.${ext}`, content, contentType: RESUME_TYPES[ext] }],
    });
    return Response.json({ ok: true });
  } catch (err) {
    console.error('[api/apply]', err instanceof Error ? err.message : err);
    return no(`We could not send your application. Please email your resume to ${MAIL_TO}.`, 500);
  }
}
