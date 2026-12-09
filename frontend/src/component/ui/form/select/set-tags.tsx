import React from 'react';
import { MultipleSelect } from './multiple-select';
import { LogoIcon } from '@/assets/icon';
import { useTag } from '@/lib/hook';

interface Props {
    name: string;
    className?: string;
    value?: number[];
    defaultValue?: number[];
    onChange?: (values: number[]) => void;
    icon?: React.ReactNode;
    title?: string;
}

export const SetTags = ({
    name,
    className,
    value,
    defaultValue,
    onChange,
    icon = <LogoIcon />,
    title = 'Теги',
}: Props) => {
    const { tags } = useTag();
    console.log(tags)

    const options = React.useMemo(
        () =>
            (tags ?? []).map((tag) => ({
                value: tag.id,
                label: tag.name,
            })),
        [tags],
    );

    return (
        <MultipleSelect
            name={name}
            options={options}
            value={value}
            defaultValue={defaultValue}
            onChange={onChange}
            icon={icon}
            title={title}
            className={className}
        />
    );
};
