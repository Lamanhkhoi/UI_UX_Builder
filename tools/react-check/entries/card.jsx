import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@repo/components/neutral/data-display/card/styles.css";
import "@repo/components/neutral/data-display/badge/styles.css";
import { Card, CardMedia, CardBody, CardEyebrow, CardTitle, CardDesc, CardFooter } from "@repo/components/neutral/data-display/card/Component.jsx";
import { Badge } from "@repo/components/neutral/data-display/badge/Component.jsx";

function Demo() {
  return (
    <div style={{ padding: 24 }} className="ui-card-grid">
      <Card>
        <CardMedia>
          <svg viewBox="0 0 24 24" width="42" height="42" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h10" />
          </svg>
        </CardMedia>
        <CardBody>
          <CardEyebrow>Bún · 25 phút</CardEyebrow>
          <CardTitle>Bún chả Hà Nội</CardTitle>
          <CardDesc>Thịt nướng than hoa, nước chấm chua ngọt, ăn cùng bún và rau sống.</CardDesc>
        </CardBody>
        <CardFooter>
          <span>Nguyễn Anh Khôi</span>
          <Badge variant="secondary">Dễ</Badge>
        </CardFooter>
      </Card>

      <Card href="#mo-ta" onClick={undefined}>
        <CardMedia>
          <svg viewBox="0 0 24 24" width="42" height="42" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
            <circle cx="12" cy="12" r="8" />
            <path d="M12 8v8M8 12h8" />
          </svg>
        </CardMedia>
        <CardBody>
          <CardEyebrow>Gợi ý</CardEyebrow>
          <CardTitle>Thêm công thức mới</CardTitle>
          <CardDesc>Tạo công thức từ nguyên liệu đang có trong bếp.</CardDesc>
        </CardBody>
        <CardFooter>
          <span>Mở trình tạo</span>
        </CardFooter>
      </Card>

      <Card variant="flat">
        <CardBody>
          <CardEyebrow>Mẹo</CardEyebrow>
          <CardTitle>Cách nấu bún chả Hà Nội chuẩn vị ngoài hàng cho cả gia đình bốn người ăn trong ngày mưa</CardTitle>
          <CardDesc>Mô tả dài để kiểm cắt dòng: thịt ba chỉ thái miếng vừa ăn, ướp với nước mắm, đường, tiêu, hành tím băm nhuyễn trong ít nhất hai mươi phút. Nướng trên than hoa đến khi cháy cạnh.</CardDesc>
        </CardBody>
        <CardFooter>
          <span>Cập nhật 2 ngày trước</span>
        </CardFooter>
      </Card>
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Demo />
  </StrictMode>
);
