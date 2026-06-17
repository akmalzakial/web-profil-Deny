export type Profile = {
    id: number;
    name: string;
    photo: string | null;
    position: string;
    party: string;
    birth_place: string | null;
    birth_date: string | null;
    period: string | null;
    dapil: string | null;
    positions: string[] | null;
    biography: string | null;
    vision: string | null;
    mission: string | null;
    educations?: Education[];
    organizations?: Organization[];
    political_careers?: PoliticalCareer[];
    created_at: string;
    updated_at: string;
};

export type Education = {
    id: number;
    profile_id: number;
    institution: string;
    level: string;
    year_start: string;
    year_end: string | null;
    sort_order: number;
    created_at: string;
    updated_at: string;
};

export type Organization = {
    id: number;
    profile_id: number;
    organization_name: string;
    position: string;
    year: string;
    sort_order: number;
    created_at: string;
    updated_at: string;
};

export type PoliticalCareer = {
    id: number;
    profile_id: number;
    position: string;
    institution: string;
    period: string;
    sort_order: number;
    created_at: string;
    updated_at: string;
};

export type Banner = {
    id: number;
    image: string;
    title: string | null;
    subtitle: string | null;
    is_active: boolean;
    sort_order: number;
    created_at: string;
    updated_at: string;
};

export type Program = {
    id: number;
    title: string;
    thumbnail: string | null;
    description: string;
    is_active: boolean;
    sort_order: number;
    created_at: string;
    updated_at: string;
};

export type News = {
    id: number;
    title: string;
    slug: string;
    thumbnail: string | null;
    content: string;
    status: 'draft' | 'published';
    published_at: string | null;
    created_at: string;
    updated_at: string;
};

export type Gallery = {
    id: number;
    title: string;
    type: 'image' | 'video';
    file: string;
    description: string | null;
    is_active: boolean;
    created_at: string;
    updated_at: string;
};

export type Agenda = {
    id: number;
    title: string;
    location: string;
    date: string;
    time: string | null;
    description: string | null;
    is_active: boolean;
    created_at: string;
    updated_at: string;
};

export type Document = {
    id: number;
    title: string;
    category: string;
    file: string;
    file_size: number;
    download_count: number;
    status: 'public' | 'private';
    created_at: string;
    updated_at: string;
};

export type Aspiration = {
    id: number;
    name: string;
    email: string;
    phone: string | null;
    title: string;
    message: string;
    status: 'new' | 'processing' | 'completed';
    admin_notes: string | null;
    read_at: string | null;
    created_at: string;
    updated_at: string;
};

export type Contact = {
    id: number;
    phone: string | null;
    email: string | null;
    address: string | null;
    maps_embed: string | null;
    created_at: string;
    updated_at: string;
};

export type Setting = {
    id: number;
    key: string;
    value: string | null;
    group: string;
    created_at: string;
    updated_at: string;
};

export type PaginatedData<T> = {
    data: T[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    from: number | null;
    to: number | null;
    links: Array<{
        url: string | null;
        label: string;
        active: boolean;
    }>;
};
