type Num = {
    page: number;
    href: string;
    current?: boolean;
};

export type PageConfig = {
    pre: Num | false;
    next: Num | false;
    nums: Num[];
    current: number;
};

export class PageService {
    total?: number;
    pageSize?: number;
    current?: number;
    basePath?: string;

    constructor(
        total?: number,
        pageSize?: number,
        current?: number,
        basePath: string = ""
    ) {
        this.total = total;
        this.pageSize = pageSize;
        this.current = current;
        this.basePath = basePath;
    }

    get totalPages() {
        return Math.ceil(Number(this.total) / Number(this.pageSize));
    }

    private makeHref(page: number) {
        return page === 1
            ? this.basePath
            : `${this.basePath}/page/${page}`;
    }

    getConfig(maxVisible = 3): PageConfig {
        const totalPages = this.totalPages;

        // 总页数为 1 时返回空分页
        if (totalPages <= 1) {
            return { pre: false, next: false, nums: [], current: this.current };
        }

        // 确保最大显示页数至少 1
        const visible = Math.max(1, maxVisible);
        const half = Math.floor(visible / 2);

        let start = Number(this.current) - half;
        let end = Number(this.current) + half;

        // 偶数个页码时，右边少一个
        if (visible % 2 === 0) {
            end -= 1;
        }

        // 边界处理
        if (start < 1) {
            start = 1;
            end = Math.min(totalPages, start + visible - 1);
        }

        if (end > totalPages) {
            end = totalPages;
            start = Math.max(1, end - visible + 1);
        }

        const nums: Num[] = [];
        for (let i = start; i <= end; i++) {
            nums.push({
                page: i,
                href: this.makeHref(i),
                current: i === this.current
            });
        }

        const pre =
            this.current > 1
                ? { page: this.current - 1, href: this.makeHref(this.current - 1) }
                : false;

        const next =
            this.current < totalPages
                ? { page: this.current + 1, href: this.makeHref(this.current + 1) }
                : false;

        return { pre, next, nums, current: this.current };
    }
}
