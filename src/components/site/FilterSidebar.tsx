"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { 
  Filter, 
  ChevronDown, 
  ChevronUp, 
  Search, 
  X, 
  Tag, 
  User, 
  BookOpen, 
  Layers, 
  Globe, 
  Tv 
} from "lucide-react";
import { CONTENT_TYPES, LANGUAGES, LEVELS, SOURCE_PLATFORMS, Topic, Speaker } from "@/lib/types";

interface FilterSidebarProps {
  topics?: Topic[];
  speakers?: Speaker[];
}

export function FilterSidebar({ topics = [], speakers = [] }: FilterSidebarProps) {
  const sp = useSearchParams();
  const router = useRouter();

  // Accordion toggle states (default open)
  const [sections, setSections] = useState({
    topic: true,
    speaker: true,
    type: true,
    level: true,
    lang: true,
    platform: true,
  });

  // Local search inputs for long lists
  const [topicSearch, setTopicSearch] = useState("");
  const [speakerSearch, setSpeakerSearch] = useState("");

  function toggleSection(name: keyof typeof sections) {
    setSections((prev) => ({ ...prev, [name]: !prev[name] }));
  }

  function setFilter(param: string, value: string | null) {
    const params = new URLSearchParams(sp.toString());
    if (!value) params.delete(param);
    else params.set(param, value);
    router.push(`/search?${params.toString()}`);
  }

  function clearAll() {
    const q = sp.get("q");
    router.push(q ? `/search?q=${encodeURIComponent(q)}` : "/search");
  }

  const currentTopic = sp.get("topic");
  const currentSpeaker = sp.get("speaker");
  const currentType = sp.get("type");
  const currentLevel = sp.get("level");
  const currentLang = sp.get("lang");
  const currentPlatform = sp.get("platform");

  // Check if any filter is active
  const hasActiveFilters = 
    currentTopic || 
    currentSpeaker || 
    currentType || 
    currentLevel || 
    currentLang || 
    currentPlatform;

  // Filter topics and speakers locally based on search inputs
  const filteredTopics = topics.filter((t) =>
    (t.display_name || t.name).toLowerCase().includes(topicSearch.toLowerCase())
  );

  const filteredSpeakers = speakers.filter((s) =>
    s.name.toLowerCase().includes(speakerSearch.toLowerCase())
  );

  // Helper component to render a premium styled radio/checkbox row
  function FilterOptionRow({
    label,
    checked,
    onClick,
    onClear,
  }: {
    label: string;
    checked: boolean;
    onClick: () => void;
    onClear?: () => void;
  }) {
    return (
      <div className="flex items-center justify-between group">
        <button
          onClick={onClick}
          className="flex items-center gap-2.5 cursor-pointer text-left py-1 text-sm font-medium text-ink-muted hover:text-forest transition-colors w-full focus:outline-none"
        >
          {/* Custom radio button design */}
          <div
            className={`w-4.5 h-4.5 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${
              checked
                ? "border-forest bg-forest shadow-sm shadow-forest/20 text-cream"
                : "border-line-strong bg-paper group-hover:border-forest/50 group-hover:bg-cream-2"
            }`}
          >
            {checked && <div className="w-1.5 h-1.5 rounded-full bg-cream animate-scale" />}
          </div>
          <span className={checked ? "text-forest font-semibold" : ""}>{label}</span>
        </button>
        {checked && onClear && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onClear();
            }}
            className="text-[10px] text-ink-faint hover:text-red-500 font-bold shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
            title="Clear option"
          >
            <X size={12} />
          </button>
        )}
      </div>
    );
  }

  // Helper component for Accordion Headers
  function AccordionHeader({
    title,
    icon: Icon,
    isOpen,
    onClick,
    hasValue,
    onClear,
  }: {
    title: string;
    icon: any;
    isOpen: boolean;
    onClick: () => void;
    hasValue: boolean;
    onClear: () => void;
  }) {
    return (
      <div className="flex items-center justify-between py-3 border-b border-line/60">
        <button
          onClick={onClick}
          className="flex items-center justify-between w-full text-left font-semibold text-ink-muted hover:text-forest transition-colors focus:outline-none"
        >
          <div className="flex items-center gap-2">
            <Icon size={15} className={`text-ink-faint group-hover:text-forest ${hasValue ? "text-forest" : ""}`} />
            <span className={hasValue ? "text-forest font-bold" : ""}>{title}</span>
          </div>
          {isOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </button>
        {hasValue && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onClear();
            }}
            className="ml-2 text-[10px] text-ink-faint hover:text-red-500 font-bold p-1 hover:bg-red-50 rounded"
            title={`Clear ${title}`}
          >
            Clear
          </button>
        )}
      </div>
    );
  }

  return (
    <aside className="rounded-2xl border border-line bg-card/85 backdrop-blur-md p-5 text-sm shadow-md h-fit sticky top-20">
      {/* Top Header */}
      <div className="flex items-center justify-between pb-4 border-b border-line mb-2">
        <div className="font-bold text-ink flex items-center gap-2 text-base">
          <Filter size={16} className="text-forest" />
          <span>Refine Content</span>
        </div>
        {hasActiveFilters && (
          <button
            onClick={clearAll}
            className="text-xs text-forest hover:text-forest-deep font-bold transition-colors flex items-center gap-1 border border-forest/20 hover:border-forest px-2 py-1 rounded-full bg-forest/5"
          >
            Reset All
          </button>
        )}
      </div>

      <div className="divide-y divide-line/40 space-y-1">
        {/* TOPIC SECTION */}
        <div>
          <AccordionHeader
            title="Topic"
            icon={Tag}
            isOpen={sections.topic}
            onClick={() => toggleSection("topic")}
            hasValue={!!currentTopic}
            onClear={() => setFilter("topic", null)}
          />
          {sections.topic && (
            <div className="pt-3 pb-4 space-y-3 animate-fade-in">
              {topics.length > 5 && (
                <div className="relative">
                  <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-ink-faint" size={13} />
                  <input
                    type="text"
                    placeholder="Search topics..."
                    value={topicSearch}
                    onChange={(e) => setTopicSearch(e.target.value)}
                    className="w-full h-8 pl-8 pr-3 text-xs bg-paper border border-line-strong rounded-lg focus:outline-none focus:border-forest/50 font-medium transition"
                  />
                  {topicSearch && (
                    <button
                      onClick={() => setTopicSearch("")}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-ink-faint hover:text-ink"
                    >
                      <X size={11} />
                    </button>
                  )}
                </div>
              )}
              <div className="max-h-48 overflow-y-auto space-y-1.5 pr-1.5 custom-scrollbar">
                {filteredTopics.length === 0 ? (
                  <p className="text-xs text-ink-faint italic py-2">No topics found</p>
                ) : (
                  filteredTopics.map((t) => (
                    <FilterOptionRow
                      key={t.id}
                      label={t.display_name || t.name}
                      checked={currentTopic === t.id}
                      onClick={() => setFilter("topic", t.id)}
                      onClear={() => setFilter("topic", null)}
                    />
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* SPEAKER SECTION */}
        <div>
          <AccordionHeader
            title="Speaker"
            icon={User}
            isOpen={sections.speaker}
            onClick={() => toggleSection("speaker")}
            hasValue={!!currentSpeaker}
            onClear={() => setFilter("speaker", null)}
          />
          {sections.speaker && (
            <div className="pt-3 pb-4 space-y-3 animate-fade-in">
              {speakers.length > 5 && (
                <div className="relative">
                  <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-ink-faint" size={13} />
                  <input
                    type="text"
                    placeholder="Search speakers..."
                    value={speakerSearch}
                    onChange={(e) => setSpeakerSearch(e.target.value)}
                    className="w-full h-8 pl-8 pr-3 text-xs bg-paper border border-line-strong rounded-lg focus:outline-none focus:border-forest/50 font-medium transition"
                  />
                  {speakerSearch && (
                    <button
                      onClick={() => setSpeakerSearch("")}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-ink-faint hover:text-ink"
                    >
                      <X size={11} />
                    </button>
                  )}
                </div>
              )}
              <div className="max-h-48 overflow-y-auto space-y-1.5 pr-1.5 custom-scrollbar">
                {filteredSpeakers.length === 0 ? (
                  <p className="text-xs text-ink-faint italic py-2">No speakers found</p>
                ) : (
                  filteredSpeakers.map((s) => (
                    <FilterOptionRow
                      key={s.id}
                      label={s.name}
                      checked={currentSpeaker === s.id}
                      onClick={() => setFilter("speaker", s.id)}
                      onClear={() => setFilter("speaker", null)}
                    />
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* CONTENT TYPE SECTION */}
        <div>
          <AccordionHeader
            title="Format Type"
            icon={BookOpen}
            isOpen={sections.type}
            onClick={() => toggleSection("type")}
            hasValue={!!currentType}
            onClear={() => setFilter("type", null)}
          />
          {sections.type && (
            <div className="pt-3 pb-4 space-y-1.5 animate-fade-in">
              {CONTENT_TYPES.map((type) => (
                <FilterOptionRow
                  key={type}
                  label={type}
                  checked={currentType === type}
                  onClick={() => setFilter("type", type)}
                  onClear={() => setFilter("type", null)}
                />
              ))}
            </div>
          )}
        </div>

        {/* LEVEL SECTION */}
        <div>
          <AccordionHeader
            title="Audience Level"
            icon={Layers}
            isOpen={sections.level}
            onClick={() => toggleSection("level")}
            hasValue={!!currentLevel}
            onClear={() => setFilter("level", null)}
          />
          {sections.level && (
            <div className="pt-3 pb-4 space-y-1.5 animate-fade-in">
              {LEVELS.map((lvl) => (
                <FilterOptionRow
                  key={lvl}
                  label={lvl}
                  checked={currentLevel === lvl}
                  onClick={() => setFilter("level", lvl)}
                  onClear={() => setFilter("level", null)}
                />
              ))}
            </div>
          )}
        </div>

        {/* LANGUAGE SECTION */}
        <div>
          <AccordionHeader
            title="Language"
            icon={Globe}
            isOpen={sections.lang}
            onClick={() => toggleSection("lang")}
            hasValue={!!currentLang}
            onClear={() => setFilter("lang", null)}
          />
          {sections.lang && (
            <div className="pt-3 pb-4 space-y-1.5 animate-fade-in">
              {LANGUAGES.map((lang) => (
                <FilterOptionRow
                  key={lang}
                  label={lang}
                  checked={currentLang === lang}
                  onClick={() => setFilter("lang", lang)}
                  onClear={() => setFilter("lang", null)}
                />
              ))}
            </div>
          )}
        </div>

        {/* PLATFORM SECTION */}
        <div>
          <AccordionHeader
            title="Source Platform"
            icon={Tv}
            isOpen={sections.platform}
            onClick={() => toggleSection("platform")}
            hasValue={!!currentPlatform}
            onClear={() => setFilter("platform", null)}
          />
          {sections.platform && (
            <div className="pt-3 pb-4 space-y-1.5 animate-fade-in">
              {SOURCE_PLATFORMS.map((platform) => (
                <FilterOptionRow
                  key={platform}
                  label={platform}
                  checked={currentPlatform === platform}
                  onClick={() => setFilter("platform", platform)}
                  onClear={() => setFilter("platform", null)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}

