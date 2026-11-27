export interface BirthdayWish {
  id: number;
  text: string;
}

export const RECIPIENT_NAME = 'Nguyễn Thu Trang';
export const BIRTHDAY_DATE = '28.11.2026';
export const BIRTHDAY_DATE_LONG = '28 tháng 11 năm 2026';
export const PAGE_TITLE = 'Chúc Mừng Sinh Nhật Nguyễn Thu Trang — 28.11.2026';
export const PAGE_SUBTITLE = 'Cậu chạm vào hộp quà để mở từng lời chúc tớ gửi nhé';

/**
 * Exact 10 birthday wishes in their exact specified order.
 */
export const BIRTHDAY_WISHES: readonly BirthdayWish[] = [
  {
    id: 1,
    text: 'Chúc cậu tuổi mới tựa hoa xuân vừa độ, sắc thắm chẳng phai, hương thơm chẳng tàn; nguyện những tháng năm sau này, trời quang nhiều hơn mưa, niềm vui nhiều hơn muộn phiền.',
  },
  {
    id: 2,
    text: 'Mong cậu một đời bình an, lòng không vướng bận, mắt luôn ánh cười; đi qua nhân gian muôn nẻo, vẫn gặp những người thương, những chuyện lành và những ngày đáng nhớ.',
  },
  {
    id: 3,
    text: 'Chúc cô gái tuổi đôi mươi của tớ, xuân xanh rực rỡ, chí lớn vươn xa, lòng mang mộng đẹp; dẫu mai này đi đến phương trời nào, vẫn sống một đời không phụ tuổi trẻ.',
  },
  {
    id: 4,
    text: 'Nguyện cậu như ánh trăng đêm rằm, chẳng cần tranh sắc cùng muôn hoa, vẫn tự mình sáng tỏ giữa trời; dịu dàng mà kiên định, thanh thản mà tự do.',
  },
  {
    id: 5,
    text: 'Mong năm tháng đối đãi với cậu bằng muôn phần dịu dàng, những điều cậu mong sớm thành hiện thực, những nỗi buồn rồi cũng hóa mây tan, những ngày bình thường cũng đủ khiến lòng vui.',
  },
  {
    id: 6,
    text: 'Chúc cậu bước qua tuổi hai mươi, trong tay có ước mơ, dưới chân có đường dài, trong lòng có yêu thương; mặc nhân gian rộng lớn, cứ tự tin mà sống cuộc đời mình muốn.',
  },
  {
    id: 7,
    text: 'Mong cậu đi qua bốn mùa đều gặp cảnh đẹp, qua năm tháng vẫn giữ lòng son, qua bao đổi dời chẳng đánh mất nét hồn nhiên; đời có vạn điều bất định, riêng niềm vui xin ở lại dài lâu.',
  },
  {
    id: 8,
    text: 'Chúc cậu tuổi mới gặp người tử tế, nghe lời chân thành, nhận những yêu thương xứng đáng; mong mọi điều tốt đẹp trên thế gian, chẳng ngại đường xa mà tìm đến cậu.',
  },
  {
    id: 9,
    text: 'Hai mươi tuổi, nguyện cậu có trời cao để mơ, có đại dương để lòng rộng mở, có núi xa để bước tới, có người thương để những ngày trở về luôn ấm áp.',
  },
  {
    id: 10,
    text: 'Chúc Thu Trang của tớ một đời hoa nở, vạn sự thuận lòng, niềm vui thường nhật, hạnh phúc lâu dài. Mong những năm tháng thanh xuân cậu đang đi qua, sau này khi ngoảnh lại, đều hóa thành miền ký ức đẹp đẽ nhất.',
  },
] as const;

export const BIRTHDAY_LETTER = {
  salutation: 'Gửi Nguyễn Thu Trang thân mến,',
  dateLine: 'Ngày 28 tháng 11 năm 2026',
  paragraphs: [
    'Vậy là mười lời chúc nhỏ đã lần lượt được mở ra, cũng là khoảnh khắc cậu chính thức bước vào tuổi hai mươi thật trong trẻo và rực rỡ.',
    'Cảm ơn cậu vì đã luôn dịu dàng, chân thành và mang đến biết bao ấm áp cho những người xung quanh. Dẫu mai này hành trình phía trước có dài rộng đến đâu, mong cậu luôn nhớ rằng mình xứng đáng với tất cả những điều tử tế và ngọt ngào nhất trên đời.',
    'Hãy nhắm mắt lại, giữ trong tim một điều ước thật đẹp cho tuổi hai mươi, rồi khẽ thổi tắt những ngọn nến lung linh này nhé.',
  ],
  closing: 'Chúc mừng sinh nhật tuổi 20 thật trọn vẹn,',
  signature: 'Gửi tặng riêng Thu Trang · 28.11.2026',
} as const;
