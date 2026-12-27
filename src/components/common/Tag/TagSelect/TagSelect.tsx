import { useState, useRef, KeyboardEvent } from "react";
import clsx from "clsx";
import Tag from "../Tag/Tag";
import styles from "./TagSelect.module.scss";
import { TagSelectProps } from "./TagSelect.types";

export default function TagSelect({
  tags,
  onAddTag,
  onRemoveTag,
  placeholder = "태그 추가",
  maxTags,
  size = "md",
  className,
  ...props
}: TagSelectProps) {
  const [inputValue, setInputValue] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const isFull = maxTags !== undefined && tags.length >= maxTags;

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.nativeEvent.isComposing) return;

    if ((e.key === "Enter" || e.key === " ") && inputValue.trim()) {
      e.preventDefault();
      if (onAddTag(inputValue.trim()) !== false) setInputValue("");
    } else if (e.key === "Backspace" && !inputValue && tags.length > 0) {
      onRemoveTag(tags.length - 1);
    }
  };

  const handleContainerClick = () => {
    inputRef.current?.focus();
  };

  return (
    <div
      className={clsx(styles.container, styles[size], className)}
      onClick={handleContainerClick}
      {...props}
    >
      {tags.map((tag, index) => (
        <Tag
          key={index}
          size={size}
          active
          onRemove={() => onRemoveTag(index)}
        >
          {tag}
        </Tag>
      ))}
      <div className={clsx(styles.inputWrapper, isFull && styles.full)}>
        {!isFull && <span className={styles.prefix}>#</span>}
        <input
          ref={inputRef}
          type="text"
          className={styles.input}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={isFull ? undefined : placeholder}
          aria-label={isFull ? `태그 ${maxTags}개를 모두 추가했어요` : placeholder}
          readOnly={isFull}
        />
      </div>
    </div>
  );
}
