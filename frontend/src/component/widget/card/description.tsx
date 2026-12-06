import { useEffect, useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { cn } from '@/lib/func';
import { Title } from '../../ui/title';
import { HiddenButton } from '../../ui/form';

interface Props {
    title?: string;
    description?: string;
    className?: string;
    collapsedHeight?: number;
}

export const Description = ({
    title = 'Описание',
    description,
    className,
    collapsedHeight = 140,
}: Props) => {
    const [expanded, setExpanded] = useState(false);
    const [needsToggle, setNeedsToggle] = useState(false);
    const contentRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = contentRef.current;
        if (!el) return;
        const fullHeight = el.scrollHeight;
        setNeedsToggle(fullHeight > collapsedHeight + 40);
    }, [description, collapsedHeight]);

    if (!description) return null;

    return (
        <section className={cn(className)}>
            <Title children={title} className="mb-3 font-bold text-white" as='h2' size='sm' />

            <div className="relative">
                <div
                    ref={contentRef}
                    className={cn(
                        'prose prose-invert max-w-none text-[15px] leading-relaxed text-smoke-dark bg-dark-primary',
                        'px-4 p-2 rounded-lg border-dark border-2 outline-dark-primary outline-1',
                        '[&_a]:text-magic-light [&_a]:underline',
                        '[&_code]:rounded [&_code]:bg-dark-card [&_code]:px-1',
                        '[&_h1]:text-xl [&_h2]:text-lg [&_h3]:text-base',
                        '[&_li]:my-0.5 [&_p]:my-2',
                        '[&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:bg-dark-card [&_pre]:p-3',
                        '[&_strong]:text-white',
                        '[&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5',
                        'overflow-hidden',
                        'transition-[max-height,opacity] duration-500 ease-in-out',
                    )}
                    style={{
                        maxHeight: expanded ? '1000px' : `${collapsedHeight}px`,
                    }}
                >
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {description}
                    </ReactMarkdown>
                </div>

                {needsToggle && !expanded && (
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-linear-to-t from-dark to-transparent" />
                )}
            </div>

            {needsToggle && (
                <HiddenButton className='pt-2' children={expanded ? 'Свернуть' : 'Читать полностью'}
                    onClick={() => setExpanded((v) => !v)} />
            )}
        </section>
    );
};
