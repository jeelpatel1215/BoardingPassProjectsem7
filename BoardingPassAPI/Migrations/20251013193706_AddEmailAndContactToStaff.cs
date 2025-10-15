using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace BoardingPassAPI.Migrations
{
    /// <inheritdoc />
    public partial class AddEmailAndContactToStaff : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "ContactNo",
                table: "Staff",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "Email",
                table: "Staff",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "ContactNo",
                table: "Staff");

            migrationBuilder.DropColumn(
                name: "Email",
                table: "Staff");
        }
    }
}
