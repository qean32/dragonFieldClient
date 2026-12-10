import { cn } from '@/lib/func';
import React from 'react';
import { useFormContext } from 'react-hook-form';
import { Title } from '../title';

interface Props {
    className?: string;
    title: string;
    name: string;
}

export const TextArea: React.FC<Props> = ({ className, title, name }) => {
    const {
        formState: { errors },
        setValue,
        watch,
    } = useFormContext();

    const textError = errors[name]?.message as string | undefined;

    const editorRef = React.useRef<HTMLPreElement>(null);

    const formValue = (watch(name) as string | undefined) ?? '';
    const [code, setCode] = React.useState<string>(formValue);

    React.useEffect(() => {
        const editor = editorRef.current;
        if (!editor) return;
        if (editor.innerText === formValue) return;
        editor.innerText = formValue;
        setCode(formValue);
    }, [formValue]);

    const syncValue = () => {
        const editor = editorRef.current;
        if (!editor) return;
        const text = editor.innerText ?? '';
        setCode(text);
        setValue(name, text, { shouldValidate: true, shouldDirty: true });
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLPreElement>) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            document.execCommand('insertText', false, '\n');
            syncValue();
        }
    };

    const handlePaste = (e: React.ClipboardEvent<HTMLPreElement>) => {
        e.preventDefault();
        const text = e.clipboardData.getData('text/plain');
        document.execCommand('insertText', false, text);
        syncValue();
    };

    return (
        <div>
            <Title children={title} size="sm" />
            <div className="relative mt-3">
                {code === '' && (
                    <p className="pointer-events-none absolute top-1.5 p-4 pt-3 text-sm opacity-20">
                        ...
                    </p>
                )}

                <pre
                    ref={editorRef}
                    contentEditable
                    suppressContentEditableWarning
                    onInput={syncValue}
                    onKeyDown={handleKeyDown}
                    onPaste={handlePaste}
                    style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}
                    className={cn(
                        'min-h-50 rounded-md bg-dark p-4 outline-none',
                        textError && 'outline outline-dragon',
                        className,
                    )}
                />
            </div>

            <p className="min-h-5 text-xs text-dragon">{textError ?? ' '}</p>
        </div>
    );
};
